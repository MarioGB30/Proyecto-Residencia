import React from 'react';
import './Modal.css';

const Modal = ({ show, onClose, title, message, type = 'info', onConfirm = null }) => {
  if (!show) return null;

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <i className="bi bi-check-circle-fill modal-icon-success"></i>;
      case 'error':
        return <i className="bi bi-exclamation-triangle-fill modal-icon-error"></i>;
      case 'warning':
        return <i className="bi bi-exclamation-circle-fill modal-icon-warning"></i>;
      case 'confirm':
        return <i className="bi bi-question-circle-fill modal-icon-confirm"></i>;
      default:
        return <i className="bi bi-info-circle-fill modal-icon-info"></i>;
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className={`modal-header modal-header-${type}`}>
          {getIcon()}
          <h3>{title}</h3>
        </div>
        <div className="modal-body">
          <p>{message}</p>
        </div>
        <div className="modal-footer">
          {onConfirm ? (
            <>
              <button className="btn btn-secondary" onClick={onClose}>
                Cancelar
              </button>
              <button className="btn btn-primary" onClick={onConfirm}>
                Confirmar
              </button>
            </>
          ) : (
            <button className="btn btn-primary" onClick={onClose}>
              Aceptar
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;
