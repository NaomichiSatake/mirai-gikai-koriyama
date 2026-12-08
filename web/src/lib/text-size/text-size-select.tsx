"use client";

import { useEffect, useId, useState } from "react";
import {
  isTextSizeScale,
  TEXT_SIZE_SCALE_KEY,
  TEXT_SIZE_SCALES,
  type TextSizeScale,
} from "./storage";

export function TextSizeSelect() {
  const id = useId();
  const [scale, setScale] = useState<TextSizeScale>("100");

  useEffect(() => {
    const saved = document.documentElement.dataset.textSize;
    if (isTextSizeScale(saved)) setScale(saved);
  }, []);

  function changeScale(value: string) {
    if (!isTextSizeScale(value)) return;
    setScale(value);
    document.documentElement.dataset.textSize = value;
    try {
      localStorage.setItem(TEXT_SIZE_SCALE_KEY, value);
    } catch {
      // Storage may be unavailable. The current page still uses the choice.
    }
  }

  return (
    <div className="flex max-w-full flex-wrap items-center gap-2">
      <label htmlFor={id} className="text-sm font-bold">文字サイズ</label>
      <select
        id={id}
        className="min-h-10 max-w-full rounded-md border border-mirai-border bg-card px-2 text-sm"
        value={scale}
        onChange={(event) => changeScale(event.target.value)}
      >
        {TEXT_SIZE_SCALES.map((size) => (
          <option key={size} value={size}>
            {size === "100" ? "標準（100%）" : `${size}%`}
          </option>
        ))}
      </select>
    </div>
  );
}
