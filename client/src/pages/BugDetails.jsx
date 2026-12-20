import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/api.js';
import { STATUSES } from '../services/constants.js';
import { formatDate, formatDateTime } from '../services/format.js';
import Badge from '../components/Badge.jsx';
import Person from '../components/Avatar.jsx';
import Icon from '../components/Icon.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import Modal from '../components/Modal.jsx';
import BugForm from '../components/BugForm.jsx';
import ConfirmDelete from '../components/ConfirmDelete.jsx';
import { useToast } from '../components/Toast.jsx';

export default function BugDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const [bug, setBug] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [savingStatus, setSavingStatus] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getBug(id);
      setBug(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  const changeStatus = async (status) => {
    setSavingStatus(true);
    try {
      const res = await api.updateBug(bug._id, { status });
      setBug(res.data);
      toast(`Status changed to ${status}`);
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setSavingStatus(false);
    }
  };

  if (loading) return <Loader label="Loading bug..." />;

  if (error) {
    return (
      <>
        <Link to="/bugs" className="back-link">
          <Icon name="back" /> Back to all bugs
        </Link>
        <ErrorMessage message={error} onRetry={load} />
      </>
    );
  }

  return (
    <>
      <Link to="/bugs" className="back-link">
        <Icon name="back" /> Back to all bugs
      </Link>

      <section className="card detail-hero">
        <div className="detail-hero-main">
          <div className="detail-id">
            <span className="id-chip">{bug.bugId}</span>
            <span className="muted">Reported {formatDate(bug.dateReported)}</span>
          </div>
          <h1>{bug.title}</h1>
          <div className="badge-row">
            <Badge value={bug.status} />
            <Badge value={bug.priority} />
            <Badge value={bug.severity} />
          </div>
        </div>
        <div className="head-actions">
          <button className="btn btn-outline" onClick={() => setEditing(true)}>
            <Icon name="edit" /> Edit
          </button>
          <button className="btn btn-danger-outline" onClick={() => setDeleting(true)}>
            <Icon name="trash" /> Delete
          </button>
        </div>
      </section>

      <div className="detail-grid">
        <div className="detail-main">
          <section className="card info-card">
            <h2>
              <Icon name="bug" /> Description
            </h2>
            <p className="prewrap">{bug.description}</p>
          </section>

          <section className="card info-card">
            <h2>
              <Icon name="layers" /> Steps to reproduce
            </h2>
            <p className="prewrap">{bug.stepsToReproduce}</p>
          </section>

          <div className="two-col">
            <section className="result result-ok">
              <h2>
                <Icon name="check-circle" /> Expected result
              </h2>
              <p className="prewrap">{bug.expectedResult}</p>
            </section>
            <section className="result result-bad">
              <h2>
                <Icon name="alert" /> Actual result
              </h2>
              <p className="prewrap">{bug.actualResult}</p>
            </section>
          </div>
        </div>

        <aside className="detail-side">
          <section className="card">
            <h2>Update status</h2>
            <select value={bug.status} onChange={(e) => changeStatus(e.target.value)} disabled={savingStatus} aria-label="Update status">
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </section>

          <section className="card">
            <h2>Details</h2>
            <dl className="meta">
              <div>
                <dt>Priority</dt>
                <dd>
                  <Badge value={bug.priority} />
                </dd>
              </div>
              <div>
                <dt>Severity</dt>
                <dd>
                  <Badge value={bug.severity} />
                </dd>
              </div>
              <div>
                <dt>Category</dt>
                <dd>
                  <span className="chip">{bug.category}</span>
                </dd>
              </div>
              <div>
                <dt>Assigned developer</dt>
                <dd>
                  <Person name={bug.assignedTo} />
                </dd>
              </div>
              <div>
                <dt>Reported by</dt>
                <dd>
                  <Person name={bug.reportedBy} />
                </dd>
              </div>
              <div>
                <dt>Date reported</dt>
                <dd>{formatDate(bug.dateReported)}</dd>
              </div>
              <div>
                <dt>Last updated</dt>
                <dd>{formatDateTime(bug.updatedAt)}</dd>
              </div>
            </dl>
          </section>
        </aside>
      </div>

      {editing && (
        <Modal title={`Edit ${bug.bugId}`} onClose={() => setEditing(false)} wide>
          <BugForm
            initial={bug}
            isEdit
            submitLabel="Save changes"
            onCancel={() => setEditing(false)}
            onSubmit={async (data) => {
              const res = await api.updateBug(bug._id, data);
              setBug(res.data);
              setEditing(false);
              toast(`${bug.bugId} updated`);
            }}
          />
        </Modal>
      )}

      {deleting && (
        <ConfirmDelete
          bug={bug}
          onCancel={() => setDeleting(false)}
          onConfirm={async () => {
            await api.deleteBug(bug._id);
            toast(`${bug.bugId} deleted`);
            navigate('/bugs');
          }}
        />
      )}
    </>
  );
}
