import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api.js';
import { STATUSES, PRIORITIES, STATUS_COLORS, PRIORITY_COLORS } from '../services/constants.js';
import { formatDate } from '../services/format.js';
import StatCard from '../components/StatCard.jsx';
import { DonutChart, BarList } from '../components/Charts.jsx';
import Badge from '../components/Badge.jsx';
import Person from '../components/Avatar.jsx';
import Icon from '../components/Icon.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';

const greeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
};

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

// A plain-language summary of the numbers
function summarize(s) {
  if (s.total === 0) return 'No bugs reported yet. When something breaks, report it and it will show up here.';
  const needAttention = s.open + s.reopened;
  const parts = [
    needAttention === 0
      ? 'Nothing is waiting for attention right now.'
      : `${plural(needAttention, 'bug')} ${needAttention === 1 ? 'needs' : 'need'} attention.`,
  ];
  if (s.inProgress) parts.push(`${s.inProgress} ${s.inProgress === 1 ? 'is' : 'are'} being worked on.`);
  if (s.critical) parts.push(`${s.critical} ${s.critical === 1 ? 'has' : 'have'} critical priority.`);
  return parts.join(' ');
}

const share = (n, total) => (total > 0 ? `${Math.round((n / total) * 100)}% of all bugs` : 'No bugs yet');

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getStats();
      setStats(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  const done = stats ? stats.resolved + stats.closed : 0;

  return (
    <>
      <section className="banner">
        <div className="banner-top">
          <div className="banner-text">
            <p className="banner-kicker">
              {greeting()} &middot; {today}
            </p>
            <h1>Welcome back</h1>
            <p className="banner-sentence">{stats ? summarize(stats) : 'Here is where your bugs stand.'}</p>
          </div>
          <Link to="/report" className="btn btn-light">
            <Icon name="plus" /> Report a bug
          </Link>
        </div>

        {stats && stats.total > 0 && (
          <div className="progress">
            <div className="progress-bar" role="img" aria-label="Bugs by status">
              {STATUSES.filter((st) => stats.byStatus[st] > 0).map((st) => (
                <span
                  key={st}
                  className="progress-seg"
                  title={`${st}: ${stats.byStatus[st]}`}
                  style={{ flexGrow: stats.byStatus[st], background: STATUS_COLORS[st] }}
                />
              ))}
            </div>
            <p className="progress-caption">
              <strong>{done}</strong> of {stats.total} bugs are resolved or closed ({Math.round((done / stats.total) * 100)}%)
            </p>
          </div>
        )}
      </section>

      {loading && <Loader label="Loading dashboard..." />}
      {error && <ErrorMessage message={error} onRetry={load} />}

      {stats && !loading && (
        <>
          <section className="stat-grid" aria-label="Bug statistics">
            <StatCard label="Total bugs" value={stats.total} color="#6d4aff" to="/bugs" icon="layers" hint="All reported bugs" />
            <StatCard label="Open" value={stats.open} color={STATUS_COLORS.Open} to="/bugs?status=Open" icon="alert" hint={share(stats.open, stats.total)} />
            <StatCard label="In progress" value={stats.inProgress} color={STATUS_COLORS['In Progress']} to="/bugs?status=In Progress" icon="clock" hint={share(stats.inProgress, stats.total)} />
            <StatCard label="Resolved" value={stats.resolved} color={STATUS_COLORS.Resolved} to="/bugs?status=Resolved" icon="check-circle" hint={share(stats.resolved, stats.total)} />
            <StatCard label="Critical priority" value={stats.critical} color={PRIORITY_COLORS.Critical} to="/bugs?priority=Critical" icon="triangle" hint={share(stats.critical, stats.total)} />
          </section>

          <section className="chart-grid">
            <div className="card">
              <div className="card-title">
                <h2>Where bugs stand</h2>
                <p>Share of bugs in each status</p>
              </div>
              <DonutChart
                total={stats.total}
                data={STATUSES.map((s) => ({ label: s, value: stats.byStatus[s], color: STATUS_COLORS[s] }))}
              />
            </div>
            <div className="card">
              <div className="card-title">
                <h2>How urgent they are</h2>
                <p>Bugs grouped by priority</p>
              </div>
              <BarList colors={PRIORITY_COLORS} data={PRIORITIES.map((p) => ({ label: p, value: stats.byPriority[p] }))} />
            </div>
            <div className="card">
              <div className="card-title">
                <h2>Where they come from</h2>
                <p>Bugs grouped by category</p>
              </div>
              <BarList data={Object.entries(stats.byCategory).map(([label, value]) => ({ label, value }))} />
            </div>
          </section>

          <section className="card table-card">
            <div className="card-head">
              <div className="card-title">
                <h2>Latest reports</h2>
                <p>The five most recently reported bugs</p>
              </div>
              <Link to="/bugs" className="link">
                View all bugs <Icon name="arrow" size={15} />
              </Link>
            </div>
            {stats.recent.length === 0 ? (
              <div className="empty">
                <p>No bugs reported yet. Found one? Report it and it will show up here.</p>
                <Link to="/report" className="btn btn-primary">
                  Report the first bug
                </Link>
              </div>
            ) : (
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Title</th>
                      <th>Priority</th>
                      <th>Status</th>
                      <th>Assigned to</th>
                      <th>Reported</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recent.map((bug) => (
                      <tr key={bug._id}>
                        <td data-label="ID">
                          <span className="id-chip">{bug.bugId}</span>
                        </td>
                        <td data-label="Title" className="cell-title">
                          <Link to={`/bugs/${bug._id}`} className="row-link">
                            {bug.title}
                          </Link>
                        </td>
                        <td data-label="Priority">
                          <Badge value={bug.priority} />
                        </td>
                        <td data-label="Status">
                          <Badge value={bug.status} />
                        </td>
                        <td data-label="Assigned to">
                          <Person name={bug.assignedTo} />
                        </td>
                        <td data-label="Reported">{formatDate(bug.dateReported)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </>
  );
}
