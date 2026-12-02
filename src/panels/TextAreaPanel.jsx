
const TextAreaPanel = ({ data, onChange, editable}) => {
    const text = data?.text ?? "";

    if (!editable) {
        return <p className="page-text-area">{text}</p>;
    }


  return (
    <div>
      <textarea className="text-area-panel" value={text} onChange={(e) => onChange({ text: e.target.value })} placeholder="Your text here" />
    </div>
  )
}

export default TextAreaPanel;
