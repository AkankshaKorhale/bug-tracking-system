import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../services/api.js';
import { STATUSES, PRIORITIES, SEVERITIES, CATEGORIES } from '../services/constants.js';
import { formatDate } from '../services/format.js';
import Badge from '../components/Badge.jsx';
import Person from '../components/Avatar.jsx';
import Icon from '../components/Icon.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import Modal from '../components/Modal.jsx';
import BugForm from '../components/BugForm.jsx';
import ConfirmDelete from '../components/ConfirmDelete.jsx';
import { useToast } from '../components/Toast.jsx';

const LIMIT = 10;

export default function BugList() {
  const navigate = useNavigate();
  const toast = useToast();
  const [params] = useSearchParams();

  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState({
    status: params.get('status') || '',
    priority: params.get('priority') || '',
    severity: params.get('severity') || '',
    category: params.get('category') || '',
    sort: 'newest',
  });
  const [page, setPage] = useState(1);

  const [bugs, setBugs] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const requestId = useRef(0);

  // Wait until the user stops typing before calling the API
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [search]);

  const load = useCallback(async () => {
    const current = ++requestId.current;
    setLoading(true);
    setError('');
    try {
      const res = await api.getBugs({ ...filters, search: debouncedSearch, page, limit: LIMIT });
      if (current !== requestId.current) return; // a newer request replaced this one
      setBugs(res.data);
      setPagination(res.pagination);
      if (page > res.pagination.pages) setPage(res.pagination.pages);
    } catch (err) {
      if (current === requestId.current) setError(err.message);
    } finally {
      if (current === requestId.current) setLoading(false);
    }
  }, [filters, debouncedSearch, page]);

  useEffect(() => {
    load();
  }, [load]);

  const setFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const hasFilters = search || filters.status || filters.priority || filters.severity || filters.category;

  const clearFilters = () => {
    setSearch('');
    setDebouncedSearch('');
    setFilters((prev) => ({ ...prev, status: '', priority: '', severity: '', category: '' }));
    setPage(1);
  };

  const changeStatus = async (bug, status) => {
    try {
      await api.updateBug(bug._id, { status });
      toast(`${bug.bugId} marked as ${status}`);
      load();
    } catch (err) {
      toast(err.message, 'error');
    }
  };

  const select = (key, label, options) => (
    <select value={filters[key]} onChange={(e) => setFilter(key, e.target.value)} aria-label={label}>
      <option value="">{label}</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );

  return (
    <>
      <div className="page-head">
        <div>
          <h1>All bugs</h1>
          <p className="muted">Showing {pagination.total} {pagination.total === 1 ? 'bug' : 'bugs'}</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/report')}>
          <Icon name="plus" /> Report a bug
        </button>
      </div>

      <div className="card filters">
        <div className="search-box">
          <Icon name="search" />
          <input
            type="search"
            placeholder="Search by title or ID (e.g. BUG-0003)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search bugs"
          />
        </div>
        <div className="filter-selects">
          {select('status', 'All statuses', STATUSES)}
          {select('priority', 'All priorities', PRIORITIES)}
          {select('severity', 'All severities', SEVERITIES)}
          {select('category', 'All categories', CATEGORIES)}
          <select value={filters.sort} onChange={(e) => setFilter('sort', e.target.value)} aria-label="Sort order">
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
          {hasFilters && (
            <button className="btn btn-outline" onClick={clearFilters}>
              <Icon name="x" size={16} /> Clear filters
            </button>
          )}
        </div>
      </div>

      {error && <ErrorMessage message={error} onRetry={load} />}

      <div className="card table-card">
        {loading && bugs.length === 0 ? (
          <Loader label="Loading bugs..." />
        ) : bugs.length === 0 && !error ? (
          <div className="empty">
            <p>{hasFilters ? 'No bugs match that search. Try removing a filter or two.' : 'No bugs reported yet. Found one? Report it and it will show up here.'}</p>
            {hasFilters ? (
              <button className="btn btn-outline" onClick={clearFilters}>
                Clear filters
              </button>
            ) : (
              <Link to="/report" className="btn btn-primary">
                Report the first bug
              </Link>
            )}
          </div>
        ) : (
          <div className={`table-wrap ${loading ? 'is-loading' : ''}`}>
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Priority</th>
                  <th>Severity</th>
                  <th>Status</th>
                  <th>Assigned to</th>
                  <th>Reported</th>
                  <th className="actions-col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {bugs.map((bug) => (
                  <tr key={bug._id}>
                    <td data-label="ID">
                      <span className="id-chip">{bug.bugId}</span>
                    </td>
                    <td data-label="Title" className="cell-title">
                      <Link to={`/bugs/${bug._id}`} className="row-link">
                        {bug.title}
                      </Link>
                      <span className="chip">{bug.category}</span>
                    </td>
                    <td data-label="Priority">
                      <Badge value={bug.priority} />
                    </td>
                    <td data-label="Severity">
                      <Badge value={bug.severity} />
                    </td>
                    <td data-label="Status">
                      <select
                        className={`status-select badge-${bug.status.toLowerCase().replace(/\s+/g, '-')}`}
                        value={bug.status}
                        onChange={(e) => changeStatus(bug, e.target.value)}
                        aria-label={`Status of ${bug.bugId}`}
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td data-label="Assigned to">
                      <Person name={bug.assignedTo} />
                    </td>
                    <td data-label="Reported">{formatDate(bug.dateReported)}</td>
                    <td data-label="Actions" className="actions-col">
                      <div className="row-actions">
                        <Link to={`/bugs/${bug._id}`} className="icon-btn" title="View details" aria-label={`View ${bug.bugId}`}>
                          <Icon name="eye" />
                        </Link>
                        <button className="icon-btn" title="Edit" aria-label={`Edit ${bug.bugId}`} onClick={() => setEditing(bug)}>
                          <Icon name="edit" />
                        </button>
                        <button className="icon-btn danger" title="Delete" aria-label={`Delete ${bug.bugId}`} onClick={() => setDeleting(bug)}>
                          <Icon name="trash" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {pagination.pages > 1 && (
          <div className="pagination">
            <button className="btn btn-outline btn-small" disabled={page <= 1} onClick={() => setPage(page - 1)}>
              Previous
            </button>
            <span>
              Page {page} of {pagination.pages}
            </span>
            <button className="btn btn-outline btn-small" disabled={page >= pagination.pages} onClick={() => setPage(page + 1)}>
              Next
            </button>
          </div>
        )}
      </div>

      {editing && (
        <Modal title={`Edit ${editing.bugId}`} onClose={() => setEditing(null)} wide>
          <BugForm
            initial={editing}
            isEdit
            submitLabel="Save changes"
            onCancel={() => setEditing(null)}
            onSubmit={async (data) => {
              await api.updateBug(editing._id, data);
              toast(`${editing.bugId} updated`);
              setEditing(null);
              load();
            }}
          />
        </Modal>
      )}

      {deleting && (
        <ConfirmDelete
          bug={deleting}
          onCancel={() => setDeleting(null)}
          onConfirm={async () => {
            await api.deleteBug(deleting._id);
            toast(`${deleting.bugId} deleted`);
            setDeleting(null);
            load();
          }}
        />
      )}
    </>
  );
}
