

import React from 'react';
import '../../../public/styles/ConfirmationModal.scss';

const ConfirmationModal = ({
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = "Confirm",
  cancelText = "Cancel",
  confirmType = "primary"
}) => {
  return (
    <div className="confirmation-modal-overlay">
      <div className="confirmation-modal-content">
        <div className="confirmation-modal-header">
          <h3>{title}</h3>
          <button className="modal-close" onClick={onCancel}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        <div className="confirmation-modal-body">
          <div className="confirmation-icon">
            <i className={`fas ${confirmType === 'danger' ? 'fa-exclamation-triangle' : 'fa-question-circle'}`}></i>
          </div>
          <p>{message}</p>
        </div>
        
        <div className="confirmation-modal-actions">
          <button 
            className={`btn btn-${confirmType}`}
            onClick={onConfirm}
          >
            {confirmText}
          </button>
          <button 
            className="btn btn-secondary"
            onClick={onCancel}
          >
            {cancelText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;