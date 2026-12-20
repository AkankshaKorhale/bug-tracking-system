import { useState } from 'react';
import Modal from './Modal.jsx';

export default function ConfirmDelete({ bug, onCancel, onConfirm }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleDelete = async () => {
    setBusy(true);
    setError('');
    try {
      await onConfirm();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <Modal title="Delete bug report" onClose={busy ? () => {} : onCancel}>
      <p>
        Delete <strong>{bug.bugId}</strong> &ldquo;{bug.title}&rdquo;? This cannot be undone.
      </p>
      {error && <div className="alert alert-error">{error}</div>}
      <div className="form-actions">
        <button className="btn btn-outline" onClick={onCancel} disabled={busy}>
          Keep bug
        </button>
        <button className="btn btn-danger" onClick={handleDelete} disabled={busy}>
          {busy ? 'Deleting...' : 'Delete bug'}
        </button>
      </div>
    </Modal>
  );
}
