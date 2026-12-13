// 데이터 접근 계층(Repository).
//
// 호출부(Server Action)는 이 파일의 getRepository() 가 돌려주는 인터페이스만 사용합니다.
// 저장 방식(파일 / 메모리 / DynamoDB)이 바뀌어도 호출부는 바꿀 필요가 없습니다.
//
// 선택 규칙:
//   1) OUTFIT_TABLE_NAME 환경변수가 설정되어 있으면 → DynamoDB 저장소
//   2) 그 외에는 → 파일 저장소 (로컬 JSON, 새로고침/재시작 후에도 데이터 유지)
//
// 참고: 메모리 구현(InMemoryPostRepository)도 그대로 두었습니다.
//       순수 임시 저장이 필요할 때 직접 사용할 수 있습니다. (기본 선택에서는 제외)

import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DeleteCommand,
  DynamoDBDocumentClient,
  PutCommand,
  ScanCommand,
  UpdateCommand,
} from "@aws-sdk/lib-dynamodb";
import type { Post, PostInput } from "./types";

// 저장소가 제공해야 하는 동작
export interface PostRepository {
  // 최신순(createdAt 내림차순)으로 전체 목록 반환
  list(): Promise<Post[]>;
  // 새 레코드 저장 후 저장된 레코드 반환
  create(input: PostInput): Promise<Post>;
  // id로 레코드 삭제. 삭제되었으면 true
  remove(id: string): Promise<boolean>;
  // 좌표 업데이트(수동 핀 지정/재지오코딩용). 대상이 있으면 갱신된 레코드, 없으면 null
  updateCoordinates(
    id: string,
    latitude: number | null,
    longitude: number | null
  ): Promise<Post | null>;
}

// 입력값으로부터 완성된 레코드 생성 (id/createdAt 부여)
function buildRecord(input: PostInput): Post {
  return {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    ...input,
  };
}

// 최신순 정렬 (createdAt 내림차순)
function sortByCreatedAtDesc(items: Post[]): Post[] {
  return [...items].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

// ────────────────────────────────────────────────────────────
// 파일 저장소 (로컬 JSON) — 기본 선택
//   data/moodmap.json 에 저장하여 새로고침/서버 재시작 후에도 유지됩니다.
// ────────────────────────────────────────────────────────────
export class FilePostRepository implements PostRepository {
  private readonly filePath: string;

  constructor(filePath: string) {
    this.filePath = filePath;
  }

  private async readAll(): Promise<Post[]> {
    try {
      const raw = await fs.readFile(this.filePath, "utf8");
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as Post[]) : [];
    } catch (err: unknown) {
      // 파일이 아직 없으면 빈 목록으로 시작
      if ((err as NodeJS.ErrnoException)?.code === "ENOENT") {
        return [];
      }
      throw err;
    }
  }

  private async writeAll(items: Post[]): Promise<void> {
    await fs.mkdir(path.dirname(this.filePath), { recursive: true });
    await fs.writeFile(this.filePath, JSON.stringify(items, null, 2), "utf8");
  }

  async list(): Promise<Post[]> {
    return sortByCreatedAtDesc(await this.readAll());
  }

  async create(input: PostInput): Promise<Post> {
    const items = await this.readAll();
    const record = buildRecord(input);
    items.push(record);
    await this.writeAll(items);
    return record;
  }

  async remove(id: string): Promise<boolean> {
    const items = await this.readAll();
    const next = items.filter((item) => item.id !== id);
    if (next.length === items.length) {
      return false;
    }
    await this.writeAll(next);
    return true;
  }

  async updateCoordinates(
    id: string,
    latitude: number | null,
    longitude: number | null
  ): Promise<Post | null> {
    const items = await this.readAll();
    const idx = items.findIndex((item) => item.id === id);
    if (idx === -1) {
      return null;
    }
    items[idx] = { ...items[idx], latitude, longitude };
    await this.writeAll(items);
    return items[idx];
  }
}

// ────────────────────────────────────────────────────────────
// 메모리 구현체 (순수 임시 — 기본 선택에서는 사용하지 않음)
// ────────────────────────────────────────────────────────────
export class InMemoryPostRepository implements PostRepository {
  private store: Post[] = [];

  async list(): Promise<Post[]> {
    return sortByCreatedAtDesc(this.store);
  }

  async create(input: PostInput): Promise<Post> {
    const record = buildRecord(input);
    this.store.push(record);
    return record;
  }

  async remove(id: string): Promise<boolean> {
    const before = this.store.length;
    this.store = this.store.filter((item) => item.id !== id);
    return this.store.length < before;
  }

  async updateCoordinates(
    id: string,
    latitude: number | null,
    longitude: number | null
  ): Promise<Post | null> {
    const idx = this.store.findIndex((item) => item.id === id);
    if (idx === -1) {
      return null;
    }
    this.store[idx] = { ...this.store[idx], latitude, longitude };
    return this.store[idx];
  }
}

// ────────────────────────────────────────────────────────────
// DynamoDB 구현체 (AWS SDK v3)
//   테이블: Places, 파티션 키: id (문자열)
//   목록은 Scan 으로 읽고, 애플리케이션에서 createdAt 기준 최신순 정렬
// ────────────────────────────────────────────────────────────
export class DynamoDbPostRepository implements PostRepository {
  private readonly tableName: string;
  private readonly doc: DynamoDBDocumentClient;

  constructor(tableName: string, region: string | undefined) {
    this.tableName = tableName;
    // 자격 증명은 코드로 주입하지 않습니다.
    // SDK 기본 자격 증명 체인(로컬: aws configure, 배포: IAM 역할)을 사용합니다.
    const client = new DynamoDBClient(region ? { region } : {});
    this.doc = DynamoDBDocumentClient.from(client);
  }

  async list(): Promise<Post[]> {
    // 소규모 데이터 기준. 규모가 커지면 페이지네이션/GSI 도입을 고려하세요.
    const result = await this.doc.send(
      new ScanCommand({ TableName: this.tableName })
    );
    const items = (result.Items ?? []) as Post[];
    return sortByCreatedAtDesc(items);
  }

  async create(input: PostInput): Promise<Post> {
    const record = buildRecord(input);
    await this.doc.send(
      new PutCommand({ TableName: this.tableName, Item: record })
    );
    return record;
  }

  async remove(id: string): Promise<boolean> {
    await this.doc.send(
      new DeleteCommand({ TableName: this.tableName, Key: { id } })
    );
    // DynamoDB Delete는 존재 여부와 무관하게 성공합니다.
    return true;
  }

  async updateCoordinates(
    id: string,
    latitude: number | null,
    longitude: number | null
  ): Promise<Post | null> {
    try {
      const result = await this.doc.send(
        new UpdateCommand({
          TableName: this.tableName,
          Key: { id },
          // 대상이 존재할 때만 갱신 (없으면 조건 실패 → null)
          ConditionExpression: "attribute_exists(id)",
          UpdateExpression: "SET latitude = :lat, longitude = :lng",
          ExpressionAttributeValues: { ":lat": latitude, ":lng": longitude },
          ReturnValues: "ALL_NEW",
        })
      );
      return (result.Attributes as Post | undefined) ?? null;
    } catch (err: unknown) {
      // 존재하지 않는 id면 조건 실패 → null로 처리
      if ((err as { name?: string })?.name === "ConditionalCheckFailedException") {
        return null;
      }
      throw err;
    }
  }
}

// ────────────────────────────────────────────────────────────
// 저장소 선택 (싱글턴)
// ────────────────────────────────────────────────────────────
let repository: PostRepository | undefined;

export function getRepository(): PostRepository {
  if (repository) {
    return repository;
  }

  const tableName = process.env.OUTFIT_TABLE_NAME;
  const region = process.env.APP_REGION;

  if (tableName) {
    repository = new DynamoDbPostRepository(tableName, region);
  } else {
    // 로컬 기본값: 프로젝트 루트의 data/moodmap.json
    const filePath = path.join(process.cwd(), "data", "moodmap.json");
    repository = new FilePostRepository(filePath);
  }

  return repository;
}
