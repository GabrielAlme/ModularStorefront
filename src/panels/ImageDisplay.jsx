import ImageUploadBox from '../components/ImageUploadBox';

const ImageDisplay = ({ data, editable, onChange }) => {
  const imageId = data?.imageId;

  const image = imageId ? (
    <img
      src={`/api/images/${imageId}`}
      alt={data.alt ?? ''}
      style={{ width: data.width ?? '100%', maxWidth: '100%' }}
      onError={(e) => { e.currentTarget.alt = 'Image not found'; }}
    />
  ) : null;

  if (!editable) {
    return image ?? <p>No image to display</p>;
  }

  return (
    <div>
      {image}
      <ImageUploadBox
        onUploaded={(result) =>
          onChange?.({ ...data, imageId: result.image_id, alt: result.filename })
        }
      />
    </div>
  );
};

export default ImageDisplay;