import React, { useEffect } from 'react';
import ReactDOM from 'react-dom';
import './TutoriaModals.css';

const ModalPortal = ({ open, onClose, children }) => {
  if (!open) return null;

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose && onClose(); };
    document.addEventListener('keydown', handleKey);
    // Asegurar clase modal-open para evitar scroll del body
    document.body.classList.add('modal-open');
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.classList.remove('modal-open');
    };
  }, [onClose]);

  return ReactDOM.createPortal(
    <>
      <div className="modal-backdrop-custom" onClick={onClose} />
      <div className="modal-custom" role="dialog" aria-modal="true">
        {children}
      </div>
    </>,
    document.body
  );
};

export default ModalPortal;
