import { useState, useEffect } from 'react';
import { FiPlus, FiTrash2, FiBookOpen, FiClock, FiCalendar } from 'react-icons/fi';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { toast } from 'react-toastify';
import Layout from '../components/Layout';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import StatCard from '../components/StatCard';
import { studyLogsAPI } from '../services/api';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const defaultForm = { subject: '', hours: '', date: '', notes: '' };

const StudyPlannerPage = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState(defaultForm);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const fetchLogs = async () => {
    try {
      const res = await studyLogsAPI.getStudyLogs();
      const data = res.data.data || [];
      setLogs(data.sort((a, b) => new Date(b.date) - new Date(a.date)));
    } catch {
      toast.error('Failed to load study logs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchLogs();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.subject.trim()) { toast.error('Subject is required'); return; }
    if (!formData.hours || Number(formData.hours) <= 0) { toast.error('Hours must be greater than 0'); return; }
    if (!formData.date) { toast.error('Date is required'); return; }
    setSaving(true);
    try {
      await studyLogsAPI.addStudyLog({ ...formData, hours: Number(formData.hours) });
      toast.success('Study session logged! 📚');
      setModalOpen(false);
      setFormData(defaultForm);
      fetchLogs();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to log study session');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await studyLogsAPI.deleteStudyLog(deleteId);
      toast.success('Study log deleted');
      fetchLogs();
    } catch {
      toast.error('Failed to delete study log');
    }
    setDeleteId(null);
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  // Stats
  const totalHours = logs.reduce((s, l) => s + (l.hours || 0), 0);
  const uniqueSubjects = new Set(logs.map((l) => l.subject)).size;
  const thisWeekHours = logs
    .filter((l) => {
      const d = new Date(l.date);
      const now = new Date();
      const weekAgo = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7);
      return d >= weekAgo;
    })
    .reduce((s, l) => s + (l.hours || 0), 0);

  // Chart: last 7 days
  const last7Days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const dayLogs = logs.filter((l) => l.date && l.date.split('T')[0] === dateStr);
    last7Days.push({
      label: d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      hours: dayLogs.reduce((s, l) => s + (l.hours || 0), 0),
    });
  }

  const chartData = {
    labels: last7Days.map((d) => d.label),
    datasets: [
      {
        label: 'Hours Studied',
        data: last7Days.map((d) => d.hours),
        backgroundColor: 'rgba(99, 57, 249, 0.5)',
        borderColor: 'hsl(250, 84%, 54%)',
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      x: {
        grid: { color: 'rgba(255,255,255,0.05)' },
        ticks: { color: 'hsl(230,10%,65%)', maxRotation: 45 },
      },
      y: {
        grid: { color: 'rgba(255,255,255,0.05)' },
        ticks: { color: 'hsl(230,10%,65%)' },
        beginAtZero: true,
      },
    },
  };

  if (loading) {
    return (
      <Layout>
        <div className="page flex-center" style={{ minHeight: '60vh' }}>
          <div className="spinner" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="page">
        <div className="page-header">
          <div>
            <h1 className="page-title">Study Planner</h1>
            <p className="page-subtitle">Log and track your study sessions</p>
          </div>
          <button className="btn btn-primary" onClick={() => { setFormData({ ...defaultForm, date: new Date().toISOString().split('T')[0] }); setModalOpen(true); }}>
            <FiPlus size={16} /> Log Study Session
          </button>
        </div>

        {/* Stats */}
        <div className="study-summary">
          <StatCard title="Total Hours" value={totalHours.toFixed(1)} icon={FiClock} color="hsl(250,84%,54%)" />
          <StatCard title="This Week" value={thisWeekHours.toFixed(1)} icon={FiCalendar} color="hsl(172,66%,50%)" />
          <StatCard title="Subjects" value={uniqueSubjects} icon={FiBookOpen} color="hsl(280,68%,60%)" />
        </div>

        {/* Chart */}
        <div className="glass-card chart-card" style={{ marginBottom: '28px' }}>
          <h3 className="chart-card-title">Weekly Study Hours</h3>
          <div style={{ height: '280px' }}>
            <Bar data={chartData} options={chartOptions} />
          </div>
        </div>

        {/* Logs Table */}
        <div className="glass-card" style={{ padding: '24px', overflow: 'auto' }}>
          <h3 className="chart-card-title">Study Logs</h3>
          {logs.length > 0 ? (
            <table className="study-logs-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Subject</th>
                  <th>Hours</th>
                  <th>Notes</th>
                  <th style={{ width: '50px' }}></th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr key={log._id}>
                    <td>{formatDate(log.date)}</td>
                    <td style={{ fontWeight: 600 }}>{log.subject}</td>
                    <td>
                      <span className="badge badge-primary">{log.hours}h</span>
                    </td>
                    <td style={{ color: 'var(--text-secondary)', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {log.notes || '—'}
                    </td>
                    <td>
                      <button className="btn btn-icon btn-ghost" onClick={() => setDeleteId(log._id)} style={{ color: 'var(--danger)' }}>
                        <FiTrash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="empty-state" style={{ padding: '40px 20px' }}>
              <div className="empty-state-icon"><FiBookOpen /></div>
              <h3 className="empty-state-title">No study logs yet</h3>
              <p className="empty-state-text">Start logging your study sessions to track your progress.</p>
            </div>
          )}
        </div>

        {/* Modal */}
        <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Log Study Session">
          <form onSubmit={handleSave}>
            <div className="form-group">
              <label className="form-label">Subject</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Data Structures"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Hours</label>
              <input
                type="number"
                className="form-input"
                placeholder="e.g. 2.5"
                min="0.1"
                step="0.1"
                value={formData.hours}
                onChange={(e) => setFormData({ ...formData, hours: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Date</label>
              <input
                type="date"
                className="form-input"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Notes (optional)</label>
              <textarea
                className="form-input form-textarea"
                placeholder="What did you study?"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />
            </div>
            <div className="modal-footer" style={{ padding: '16px 0 0', borderTop: 'none' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving...' : 'Log Session'}
              </button>
            </div>
          </form>
        </Modal>

        <ConfirmDialog
          isOpen={!!deleteId}
          onClose={() => setDeleteId(null)}
          onConfirm={handleDelete}
          title="Delete Study Log"
          message="Are you sure you want to delete this study log?"
        />
      </div>
    </Layout>
  );
};

export default StudyPlannerPage;
