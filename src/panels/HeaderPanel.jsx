const HeaderPanel = ({ data, onChange, editable}) => {
    const text = data?.text ?? "";

    if (!editable) {
        return <p className="header-text-area">{text}</p>;
    }


  return (
    <div>
      <textarea className="header-area-panel" value={text} onChange={(e) => onChange({ text: e.target.value })} placeholder="Your text here" />
    </div>
  )
}

export default HeaderPanel;
