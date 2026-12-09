import React, {useState, useRef, useEffect} from 'react'
import { useAuth } from '../authorization';
import Button from './Button';

const ALLOWED = ['image/png', 'image/jpeg', 'image/jpg'];

const ImageUploadBox = () => {
  const {token} = useAuth();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [name, setName] = useState('');
  const [isDrag, setIsDrag] = useState(false);
  const [status, setStatus] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    if(!file) {
      setPreview(null);
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  const chooseFile = (f) => {
    if (!f) return;
    if(!ALLOWED.includes(f.type)) {
      setStatus('Please choose a PNG, JPG, or JPEG image.');
      return;
    }
    setStatus('');
    setFile(f)
  }

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDrag(false);
    chooseFile(e.dataTransfer.files[0]);
  }

  const handleUpload = async (e) => {
    ev.preventDefault();

    const data = new FormData();
    data.append('file', file);
    data.append('filename', name.trim());

  }

  return (
    <div>
      <form onSubmit={handleUpload}>
        <div className="dropbox"
          onDragOver={(e) => { e.preventDefault(); setIsDrag(true); }}
          onDragLeave={() => setIsDrag(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          {preview ? ( <img src={preview} alt="Preview" className="img_preview"/> ) : ( <p>Drag and image or click to browse</p>) }
          <input 
          ref={fileInputRef} 
          type="file" 
          accept={ALLOWED.join(',')} 
          hidden 
          onChange={(e) => chooseFile(e.target.files[0])}
          />
        </div>

        <input className="text_box"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="(Optional) Name for the file"
        />

        <Button className="nav_btn" type="submit" disabled={!file}>Upload</Button>
        {status && <p>{status}</p>}
      </form>
    </div>
  )
}

export default ImageUploadBox
