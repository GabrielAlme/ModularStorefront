import React, {useState, useRef} from 'react'

const ImageUploadBox = () => {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [url, setUrl] = useState('');
    const [isDrag, setIsDrag] = useState(false);
    const [status, setStatus] = useState('');
    const fileInputRef = useRef(null);

    const handleUpload = (selectedFile) => {
        if (selectedFile && selectedFile.type.startsWith('image/')) {
            setFile(selectedFile);
            setPreview(url.createObjectURL(selectedFile));
            setStatus('');
        } else {
            setStatus('Please Select a valid image file');
        }
    }
  return (
    <div>
      <form onSubmit={handleUpload}>
        <input className="form-control" ref={(ref) => {this.uploadInput = ref; }} type="file" />
        <input className="form-control" ref={(ref) => {this.fileName = ref; }} type="text" placeholdr="(Optional) name for the file" />
        <button className="btn btn-success" type>Upload</button>
      </form>
    </div>
  )
}

export default ImageUploadBox
