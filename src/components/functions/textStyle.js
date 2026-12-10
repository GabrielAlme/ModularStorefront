export const ALIGNMENTS = ["left", "center", "right"];

export function textStyle(data, defaultSize) {
  const size = Math.min(96, Math.max(8, Number(data?.fontSize) || defaultSize));
  return { textAlign: data?.align ?? "left", fontSize: `${size}px` };
}