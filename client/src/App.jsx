import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import { ToastProvider } from './components/Toast.jsx';
import Dashboard from './pages/Dashboard.jsx';
import BugList from './pages/BugList.jsx';
import ReportBug from './pages/ReportBug.jsx';
import BugDetails from './pages/BugDetails.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <ToastProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="bugs" element={<BugList />} />
          <Route path="bugs/:id" element={<BugDetails />} />
          <Route path="report" element={<ReportBug />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </ToastProvider>
  );
}
