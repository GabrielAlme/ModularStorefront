import FilteredTextArea from "../components/children/FilteredTextArea";

const TextAreaPanel = ({ data, onChange, editable, error }) => {
    const text = data?.text ?? "";

    if (!editable) {
        return <p className="page-text-area">{text}</p>;
    }


  return (
    <div>
      <FilteredTextArea className="text-area-panel" value={text} onChange={(e) => onChange({ text: e.target.value })} placeholder="Your text here" error={error}/>
    </div>
  );
};

export default TextAreaPanel;
