"use client";

import { useState, type KeyboardEvent } from "react";
import { MOOD_TAG_MAX_LENGTH, normalizeMoodTag } from "@/lib/types";

interface Props {
  tags: string[];
  onChange: (tags: string[]) => void;
  invalid?: boolean;
}

// 해시태그 칩 입력.
// Enter 또는 쉼표로 태그를 추가하고, 각 칩은 개별 삭제할 수 있습니다.
export default function MoodTagInput({ tags, onChange, invalid }: Props) {
  const [draft, setDraft] = useState("");

  function addTag(raw: string) {
    const value = normalizeMoodTag(raw);
    if (!value) return;
    if (value.length > MOOD_TAG_MAX_LENGTH) return;
    // 중복(대소문자 무시) 방지
    const exists = tags.some((t) => t.toLowerCase() === value.toLowerCase());
    if (exists) {
      setDraft("");
      return;
    }
    onChange([...tags, value]);
    setDraft("");
  }

  function removeTag(index: number) {
    onChange(tags.filter((_, i) => i !== index));
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(draft);
    } else if (e.key === "Backspace" && draft === "" && tags.length > 0) {
      // 빈 입력에서 Backspace → 마지막 태그 삭제
      removeTag(tags.length - 1);
    }
  }

  function handleChange(value: string) {
    // 쉼표가 들어오면 즉시 태그로 변환
    if (value.includes(",")) {
      const parts = value.split(",");
      const last = parts.pop() ?? "";
      parts.forEach((p) => addTag(p));
      setDraft(last);
    } else {
      setDraft(value);
    }
  }

  return (
    <div className={`tag-input ${invalid ? "tag-input--invalid" : ""}`}>
      {tags.map((tag, i) => (
        <span key={`${tag}-${i}`} className="chip">
          <span className="chip__hash">#</span>
          {tag}
          <button
            type="button"
            className="chip__remove"
            aria-label={`${tag} 삭제`}
            onClick={() => removeTag(i)}
          >
            ×
          </button>
        </span>
      ))}
      <input
        type="text"
        className="tag-input__field"
        value={draft}
        placeholder={tags.length === 0 ? "예: 힙한, 미니멀 (Enter로 추가)" : ""}
        maxLength={MOOD_TAG_MAX_LENGTH}
        onChange={(e) => handleChange(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={() => addTag(draft)}
      />
    </div>
  );
}
