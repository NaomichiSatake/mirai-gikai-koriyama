const STORAGE_KEY = "text-size-large";

export const TEXT_SIZE_SCALE_KEY = "text-size-scale";
export const TEXT_SIZE_SCALES = ["100", "125", "150", "200"] as const;
export type TextSizeScale = (typeof TEXT_SIZE_SCALES)[number];

export function isTextSizeScale(value: unknown): value is TextSizeScale {
  return TEXT_SIZE_SCALES.some((scale) => scale === value);
}

export function getTextSizeLargeFromStorage(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(STORAGE_KEY) === "true";
}

export function setTextSizeLargeToStorage(enabled: boolean): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, enabled.toString());
}
