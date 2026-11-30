// A panel that draws a basic shape (rectangle, circle, triangle, ...) the user can recolor.
// It's a NEW file, like StoreElements.jsx and ImagePanel.jsx, so it doesn't change anyone else's code.
//
// Settings live in the saved layout: MosaicWorkspace passes `data` (the saved settings) and
// `onChange` (call it with the new settings). On the public storefront PanelRender passes `data`
// but NO onChange, so visitors just see the shape without the editing controls.

// Every shape is drawn inside a 100 x 100 box and stretched to fill the panel.
// To add a shape later, add one entry here: `points` for a polygon, or `el` for anything else.
export const SHAPES = {
  rectangle: { label: 'Rectangle', el: (p) => <rect x="0" y="0" width="100" height="100" {...p} /> },
  rounded: { label: 'Rounded', el: (p) => <rect x="0" y="0" width="100" height="100" rx="18" ry="18" {...p} /> },
  circle: { label: 'Circle', el: (p) => <ellipse cx="50" cy="50" rx="50" ry="50" {...p} /> },
  triangle: { label: 'Triangle', points: '50,0 100,100 0,100' },
  diamond: { label: 'Diamond', points: '50,0 100,50 50,100 0,50' },
  hexagon: { label: 'Hexagon', points: '25,0 75,0 100,50 75,100 25,100 0,50' },
  star: {
    label: 'Star',
    points: '50,0 61,35 98,35 68,57 79,91 50,70 21,91 32,57 2,35 39,35',
  },
  line: { label: 'Line', el: (p) => <line x1="0" y1="50" x2="100" y2="50" {...p} /> },
};

const DEFAULTS = { shape: 'rectangle', fill: '#2563eb', stroke: '#1e3a8a', strokeWidth: 2, opacity: 100 };

// Only accept real #rrggbb colors from saved data, so a bad value can't end up in the page.
const color = (value, fallback) => (/^#[0-9a-f]{6}$/i.test(value) ? value : fallback);
const clamp = (n, min, max, fallback) => (Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback);

export default function ShapePanel({ data, onChange }) {
  const s = { ...DEFAULTS, ...data };
  const def = SHAPES[s.shape] ?? SHAPES.rectangle;
  const editable = typeof onChange === 'function';
  const update = (patch) => editable && onChange({ ...s, ...patch });

  const strokeWidth = clamp(Number(s.strokeWidth), 0, 20, DEFAULTS.strokeWidth);
  const common = {
    fill: s.shape === 'line' ? 'none' : color(s.fill, DEFAULTS.fill),
    stroke: color(s.stroke, DEFAULTS.stroke),
    // a line is only visible through its stroke, so give it some thickness even at 0
    strokeWidth: s.shape === 'line' ? Math.max(strokeWidth, 2) : strokeWidth,
    vectorEffect: 'non-scaling-stroke', // keeps the border the same thickness when the panel is resized
    strokeLinejoin: 'round',
  };

  const drawing = (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      role="img"
      aria-label={def.label}
      style={{
        width: '100%', height: '100%', display: 'block', overflow: 'visible',
        opacity: clamp(Number(s.opacity), 0, 100, 100) / 100,
      }}
    >
      {def.el ? def.el(common) : <polygon points={def.points} {...common} />}
    </svg>
  );

  if (!editable) return <div style={{ width: '100%', height: '100%', padding: 4, boxSizing: 'border-box' }}>{drawing}</div>;

  return (
    <div style={{ padding: 8, display: 'flex', flexDirection: 'column', gap: 8, height: '100%', boxSizing: 'border-box' }}>
      <div style={{ flex: 1, minHeight: 60, padding: 4 }}>{drawing}</div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {Object.entries(SHAPES).map(([key, { label }]) => (
          <button
            key={key}
            type="button"
            onClick={() => update({ shape: key })}
            aria-pressed={key === s.shape}
            style={{ opacity: key === s.shape ? 1 : 0.55, fontWeight: key === s.shape ? 'bold' : 'normal' }}
          >
            {label}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
        {s.shape !== 'line' && (
          <label>Fill <input type="color" value={color(s.fill, DEFAULTS.fill)} onChange={(e) => update({ fill: e.target.value })} /></label>
        )}
        <label>Border <input type="color" value={color(s.stroke, DEFAULTS.stroke)} onChange={(e) => update({ stroke: e.target.value })} /></label>
        <label>
          Border size{' '}
          <input type="range" min="0" max="20" value={strokeWidth} onChange={(e) => update({ strokeWidth: Number(e.target.value) })} />
        </label>
        <label>
          Opacity{' '}
          <input type="range" min="10" max="100" value={clamp(Number(s.opacity), 0, 100, 100)} onChange={(e) => update({ opacity: Number(e.target.value) })} />
        </label>
      </div>
    </div>
  );
}
