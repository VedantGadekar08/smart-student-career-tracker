import { FiAlertTriangle } from 'react-icons/fi';
import Modal from './Modal';

const ConfirmDialog = ({ isOpen, onClose, onConfirm, title = 'Confirm Delete', message = 'Are you sure you want to delete this item? This action cannot be undone.' }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <div style={{ padding: '8px 0' }}>
        <div className="confirm-dialog-icon">
          <FiAlertTriangle />
        </div>
        <p className="confirm-dialog-message">{message}</p>
      </div>
      <div className="modal-footer" style={{ padding: '16px 0 0', borderTop: 'none' }}>
        <button className="btn btn-secondary" onClick={onClose}>
          Cancel
        </button>
        <button
          className="btn btn-danger"
          onClick={() => {
            onConfirm();
            onClose();
          }}
        >
          Delete
        </button>
      </div>
    </Modal>
  );
};

export default ConfirmDialog;
