import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

export default function StatCard({ label, value, color, to, icon, hint }) {
  return (
    <Link to={to} className="stat-card" style={{ '--c': color }}>
      <span className="stat-top">
        <span className="stat-icon">
          <Icon name={icon} size={22} />
        </span>
        <span className="stat-arrow">
          <Icon name="arrow" size={16} />
        </span>
      </span>
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
      {hint && <span className="stat-hint">{hint}</span>}
    </Link>
  );
}
