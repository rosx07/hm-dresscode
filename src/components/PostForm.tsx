"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { createPost, type FormState } from "@/app/actions";
import {
  LOCATION_MAX_LENGTH,
  OUTFIT_MAX_LENGTH,
} from "@/lib/types";
import MoodTagInput from "./MoodTagInput";

const initialState: FormState = {};

export default function PostForm() {
  const [state, formAction, pending] = useActionState(createPost, initialState);
  const [tags, setTags] = useState<string[]>([]);
  const formRef = useRef<HTMLFormElement>(null);

  // 등록 성공 시 폼과 태그를 초기화합니다. (연속 등록 지원)
  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
      setTags([]);
    }
  }, [state.success]);

  const errors = state.errors ?? {};

  return (
    <form ref={formRef} action={formAction} className="card form">
      <h2 className="form__title">새 장소 기록</h2>

      {state.success && state.message ? (
        <p className="banner banner--success" role="status">
          {state.message}
        </p>
      ) : null}

      <div className="field">
        <label htmlFor="location">
          동네 / 장소 <span className="req">필수</span>
        </label>
        <input
          id="location"
          name="location"
          type="text"
          maxLength={LOCATION_MAX_LENGTH}
          placeholder="예: 서울 성수동 연무장길, 서울 한강공원 반포지구"
          aria-invalid={errors.location ? true : undefined}
        />
        {errors.location ? <p className="error">{errors.location}</p> : null}
      </div>

      <div className="field">
        <label>
          분위기 키워드 <span className="req">필수</span>
        </label>
        <MoodTagInput
          tags={tags}
          onChange={setTags}
          invalid={Boolean(errors.moodTags)}
        />
        {/* 서버 액션 전달용: 태그 배열을 JSON으로 실어 보냅니다. */}
        <input type="hidden" name="moodTags" value={JSON.stringify(tags)} />
        <p className="hint">Enter 또는 쉼표(,)로 태그를 추가하세요.</p>
        {errors.moodTags ? <p className="error">{errors.moodTags}</p> : null}
      </div>

      <div className="field">
        <label htmlFor="outfit">
          추천 옷차림 <span className="opt">선택</span>
        </label>
        <textarea
          id="outfit"
          name="outfit"
          rows={3}
          maxLength={OUTFIT_MAX_LENGTH}
          placeholder="예: 오버핏 셔츠에 와이드 데님, 화이트 스니커즈"
          aria-invalid={errors.outfit ? true : undefined}
        />
        {errors.outfit ? <p className="error">{errors.outfit}</p> : null}
      </div>

      <button type="submit" className="btn btn--primary" disabled={pending}>
        {pending ? "등록 중…" : "장소 등록"}
      </button>
    </form>
  );
}
