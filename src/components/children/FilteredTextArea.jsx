const FilteredTextArea = ({ error, className = "", ...rest }) => (
  <>
    <textarea className={`${className} ${error ? "input-error" : ""}`} {...rest} />
    {error && <p className="input-error-message">{error}</p>}
  </>
);

export default FilteredTextArea;