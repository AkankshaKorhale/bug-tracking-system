import { useNavigate } from 'react-router-dom';
import { api } from '../services/api.js';
import BugForm from '../components/BugForm.jsx';
import Icon from '../components/Icon.jsx';
import { useToast } from '../components/Toast.jsx';

const tips = [
  'Use a short title that says what broke and where.',
  'List the steps one by one so anyone can repeat them.',
  'Say what you expected and what actually happened.',
  'Pick the priority by how soon it must be fixed, and the severity by how badly it hurts.',
];

export default function ReportBug() {
  const navigate = useNavigate();
  const toast = useToast();

  const handleSubmit = async (data) => {
    const res = await api.createBug(data);
    toast(`${res.data.bugId} reported`);
    navigate(`/bugs/${res.data._id}`);
  };

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Report a bug</h1>
          <p className="muted">Give the team enough detail to reproduce and fix the problem.</p>
        </div>
      </div>

      <div className="report-layout">
        <div className="card form-card">
          <BugForm submitLabel="Report bug" onSubmit={handleSubmit} onCancel={() => navigate('/bugs')} />
        </div>

        <aside className="card tips-card">
          <span className="tips-icon">
            <Icon name="sparkle" size={20} />
          </span>
          <h2>Tips for a great report</h2>
          <ul>
            {tips.map((tip) => (
              <li key={tip}>
                <Icon name="check" size={16} />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
}
