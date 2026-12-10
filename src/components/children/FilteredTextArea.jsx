import TextSettings from "./TextSettings";

const FilteredTextArea = ({ error, className = "", settings, onSettingsChange, ...rest }) => (
  <div className="text-editor">
    {settings && (
      <TextSettings
        align={settings.align}
        fontSize={settings.fontSize}
        font={settings.font}
        onChange={onSettingsChange}
      />
    )}
    <textarea className={`${className} ${error ? "input-error" : ""}`} {...rest} />
    {error && <p className="input-error-message">{error}</p>}
  </div>
);

export default FilteredTextArea;