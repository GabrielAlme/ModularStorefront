export const ALIGNMENTS = ["left", "center", "right"];

export const DEFAULT_FONT = "timesNewRoman";

export const FONTS = {
  timesNewRoman: { label: "Times New Roman", stack: "'Times New Roman', Times, serif" },
  georgia: { label: "Georgia", stack: "Georgia, serif" },
  garamond: { label: "Garamond", stack: "Garamond, 'EB Garamond', serif" },
  arial: { label: "Arial", stack: "Arial, Helvetica, sans-serif" },
  verdana: { label: "Verdana", stack: "Verdana, Geneva, sans-serif" },
  tahoma: { label: "Tahoma", stack: "Tahoma, Geneva, sans-serif" },
  trebuchet: { label: "Trebuchet MS", stack: "'Trebuchet MS', Helvetica, sans-serif" },
  segoe: { label: "Segoe UI", stack: "'Segoe UI', system-ui, sans-serif" },
  courierNew: { label: "Courier New", stack: "'Courier New', Courier, monospace" },
  comicSans: { label: "Comic Sans MS", stack: "'Comic Sans MS', 'Comic Sans', cursive" },
};

export function textStyle(data, defaultSize) {
  const size = Math.min(96, Math.max(8, Number(data?.fontSize) || defaultSize));
  const font = FONTS[data?.font] ?? FONTS[DEFAULT_FONT];
  return { textAlign: data?.align ?? "left", fontSize: `${size}px`, fontFamily: font.stack };
}