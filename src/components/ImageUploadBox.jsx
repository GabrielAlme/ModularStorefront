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
    e.preventDefault();
    if (!file) {
      setStatus('Choose an image first.');
      return;
    }

    try {
      setStatus('Uploading...');
      const res = await fetch('/api/images', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': file.type,
          'x-filename': encodeURIComponent(name.trim() || file.name),
        },
        body: file, 
      });
      const result = await res.json();
      if (!res.ok) {
        setStatus(result.error || 'Upload failed');
        return;
      }
      setStatus('Uploaded!');
      setFile(null);
      setName('');
      if (fileInputRef.current) fileInputRef.current.value = '';
      onUploaded?.({ ...result, url:'api/images${result.image_id'});
    } catch (err) {
      console.error(err);
      setStatus('Could not reach server');
    }
  };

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
