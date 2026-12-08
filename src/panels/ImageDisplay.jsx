import React from 'react'
import ImageUploadBox from '../components/ImageUploadBox';


const ImageDisplay = ({ data, error, editable }) => {
  const image = data?.text ?? "";
  if (!editable) {
    if ( image === ""){
      return <p>No image to display</p>;
    }
    return <img src={image} />;
  }
  return (
    <div>
      <ImageUploadBox />
    </div>
  )
}

export default ImageDisplay
