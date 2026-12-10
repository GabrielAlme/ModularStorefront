import FilteredTextArea from "../components/children/FilteredTextArea";
import { textStyle } from "../components/functions/textStyle";

const TextAreaPanel = ({ data, onChange, editable, error }) => {
    const text = data?.text ?? "";
    const update = (changes) => onChange({ ...data, ...changes });
    const DEFAULT_SIZE = 16;
    const style = textStyle(data, DEFAULT_SIZE);

    if (!editable) {
        return <p className="page-text-area" style={style}>{text}</p>;
    }


  return (
    <div>
      <FilteredTextArea settings={{ align: data?.align ?? "left", fontSize: data?.fontSize ?? DEFAULT_SIZE, font: data?.font ?? "Times New Roman" }} style={style} onSettingsChange={update} className="text-area-panel" value={text} onChange={(e) => onChange({ text: e.target.value })} placeholder="Your text here" error={error}/>
    </div>
  );
};

export default TextAreaPanel;
