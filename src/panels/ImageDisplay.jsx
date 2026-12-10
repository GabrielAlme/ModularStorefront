import ImageUploadBox from '../components/ImageUploadBox';

const ImageDisplay = ({ data, editable, onChange }) => {
  const url = data?.url;
  console.log('ImageDisplay data:', data);
  const image = url ? (
    <img src={url} 
    alt={data.alt ?? ''} 
    className="displayImages" />
  ) : null;

  if (!editable) {
    return image ?? <p>No image to display</p>;
  }

  return (
    <div>
      {image}
      <ImageUploadBox
        onUploaded={(result) =>
          onChange?.({ ...data, url: result.url, publicId: result.publicId, alt: data?.alt ?? '' })
        }
      />
    </div>
  );
};

export default ImageDisplay;