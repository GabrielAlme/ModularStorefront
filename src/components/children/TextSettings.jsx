import { useState, useEffect } from "react";
import { ALIGNMENTS, FONTS } from "../functions/textStyle";

const TextSettings = ({ align, fontSize, font, onChange }) => {
  const [draftSize, setDraftSize] = useState(String(fontSize));

  useEffect(() => {
    setDraftSize(String(fontSize));
  }, [fontSize]);

  const applySize = () => {
    const size = Math.min(96, Math.max(8, Number(draftSize) || fontSize));
    setDraftSize(String(size));
    onChange({ fontSize: size });
  };

  return (
    <div className="text-settings">
      {ALIGNMENTS.map((a) => (
        <button
          key={a}
          className={align === a ? "text-setting-btn active" : "text-setting-btn"}
          onClick={() => onChange({ align: a })}
        >
          {a}
        </button>
      ))}
        <input
          className="settings-text_box"
          type="number"
          min={8}
          max={96}
          value={draftSize}
          onChange={(e) => setDraftSize(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") applySize(); }}
        />
      <button className="text-setting-btn" onClick={applySize} disabled={draftSize === String(fontSize)}>
        Change font
      </button>
        <select className="settings-dropbox" value={font} onChange={(e) => onChange({ font: e.target.value })}>
            {Object.entries(FONTS).map(([key, { label }]) => (
            <option key={key} value={key}>{label}</option>
        ))}
  </select>
    </div>
  );
};

export default TextSettings;