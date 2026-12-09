import { useState } from 'react';
import { useAuth } from '../authorization';
import Modal from './Modal';
import Button from './Button';

const SiteRename = ({onClose}) => {
    const [error, setError] = useState("");
    const [newName, setNewName] = useState("");
    const { token } = useAuth();

    //Function for renaming the currently loaded store
    async function changeName(name) {
    const trimmed = name.trim();
    if (!trimmed) {
        setError("Name can't be empty");
        return;
    }
    try {
        const response = await fetch(`/api/stores/me/name`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ slug:trimmed }),
        });
        const data = await response.json();

        if (!response.ok) {
        setError(data.error);
        return;
        }
        setError("")
        onClose();
        alert("Successfully renamed store!");
    } catch (error) {
        console.error("changeName failed: ", error)
        setError("Could not reach server");
    }
    }
  return (
    <Modal isOpen onClose={onClose}>
        <h2>Rename your project:</h2>
        <input className="text_box"
        type="text"
        value={newName}
        onChange={(e) => setNewName(e.target.value)}
        required
        />
        <div>
        <Button onClick={() => changeName(newName)} className='nav_btn'>Save</Button>
        <Button onClick={onClose} className='nav_btn'>Cancel</Button>
        </div>
        {error && <p style={{ color: "red" }}>{error}</p>}
    </Modal>
  )
}

export default SiteRename
