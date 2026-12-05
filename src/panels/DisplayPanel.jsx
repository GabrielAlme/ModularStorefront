const DisplayPanel = ({ data, onChange, editable}) => {
    const text = data?.text ?? "";

    if (!editable) {
        return (
            <div>
                
            </div>
        )
    }


  return (
    <div>
        
    </div>
  )
}

export default DisplayPanel;