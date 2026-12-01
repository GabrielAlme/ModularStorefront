import { createPortal } from "react-dom";

const Modal = ({ isOpen, onClose, closeOnClickOut = true, children }) => {
    if (!isOpen) return null;

    return createPortal(
        <div className="modal-backdrop" onClick={closeOnClickOut ? onClose : undefined}>
            {!closeOnClickOut && (
                <button className="close-button" onClick={onClose}>✕</button>
            )}
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                {children}
            </div>
        </div>,
        document.body
    );
};

export default Modal;