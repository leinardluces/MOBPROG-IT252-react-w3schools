import { useEffect } from 'react';
import ReactDOM from 'react-dom';

// Portal modal: renders into #modal-root (falls back to <body>), outside the app tree.
const Modal = ({
  isOpen,
  onClose,
  projectTitle,
  heading = 'Description',
  description,
  tech,
}) => {
  // Close with the Escape key while the modal is open.
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null; // Conditional rendering

  return ReactDOM.createPortal(
    <div
      className="modal-backdrop"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '18px',
        background: 'rgba(14, 18, 54, 0.75)',
      }}
      onClick={onClose}
    >
      <div
        className="modal-box"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="modal-title" className="modal-title">{projectTitle}</h2>

        <h3 className="modal-label">{heading}:</h3>
        <p className="modal-text">{description}</p>

        {tech && (
          <p className="modal-text">
            <strong>TECH:</strong> {tech}
          </p>
        )}

        <button type="button" className="modal-close" onClick={onClose}>
          Close
        </button>
      </div>
    </div>,
    document.getElementById('modal-root') || document.body
  );
};

export default Modal;