const EmptySpacePanel = ({editable}) => {

    if (!editable) {
        return <div/>;
    }


  return (
    <div>
      <p> This Panel is for creating empty space on your storefront </p>
    </div>
  )
}

export default EmptySpacePanel;