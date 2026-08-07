import { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiBriefcase } from 'react-icons/fi';
import { toast } from 'react-toastify';
import Layout from '../components/Layout';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import { applicationsAPI } from '../services/api';

const statusOptions = ['Applied', 'Interview', 'Offered', 'Rejected'];
const statusBadgeClass = {
  Applied: 'badge-primary',
  Interview: 'badge-warning',
  Offered: 'badge-success',
  Rejected: 'badge-danger',
};
const statusColor = {
  Applied: 'hsl(250, 84%, 54%)',
  Interview: 'hsl(36, 95%, 55%)',
  Offered: 'hsl(152, 69%, 45%)',
  Rejected: 'hsl(0, 78%, 55%)',
};

const defaultForm = { companyName: '', role: '', appliedDate: '', status: 'Applied', notes: '' };

const PlacementTrackerPage = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState(defaultForm);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const fetchApps = async () => {
    try {
      const res = await applicationsAPI.getApplications();
      setApps(res.data.data || []);
    } catch {
      toast.error('Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchApps();
  }, []);

  const openAdd = () => {
    setEditing(null);
    setFormData({ ...defaultForm, appliedDate: new Date().toISOString().split('T')[0] });
    setModalOpen(true);
  };

  const openEdit = (app) => {
    setEditing(app);
    setFormData({
      companyName: app.companyName,
      role: app.role,
      appliedDate: app.appliedDate ? app.appliedDate.split('T')[0] : '',
      status: app.status || 'Applied',
      notes: app.notes || '',
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.companyName.trim()) { toast.error('Company name is required'); return; }
    if (!formData.role.trim()) { toast.error('Role is required'); return; }
    setSaving(true);
    try {
      if (editing) {
        await applicationsAPI.updateApplication(editing._id, formData);
        toast.success('Application updated!');
      } else {
        await applicationsAPI.addApplication(formData);
        toast.success('Application added!');
      }
      setModalOpen(false);
      fetchApps();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save application');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await applicationsAPI.deleteApplication(deleteId);
      toast.success('Application deleted');
      fetchApps();
    } catch {
      toast.error('Failed to delete application');
    }
    setDeleteId(null);
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  // Pipeline counts
  const pipelineCounts = {};
  statusOptions.forEach((s) => { pipelineCounts[s] = 0; });
  apps.forEach((a) => {
    if (pipelineCounts[a.status] !== undefined) pipelineCounts[a.status]++;
  });

  const filtered = filter === 'All' ? apps : apps.filter((a) => a.status === filter);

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
            <h1 className="page-title">Placement Tracker</h1>
            <p className="page-subtitle">Track your job applications and interviews</p>
          </div>
          <button className="btn btn-primary" onClick={openAdd}>
            <FiPlus size={16} /> Add Application
          </button>
        </div>

        {/* Pipeline */}
        <div className="pipeline">
          {statusOptions.map((status) => (
            <div key={status} className="glass-card glass-card-hover pipeline-column">
              <div className="pipeline-count" style={{ color: statusColor[status] }}>
                {pipelineCounts[status]}
              </div>
              <div className="pipeline-label">{status}</div>
            </div>
          ))}
        </div>

        {/* Filter Tabs */}
        <div className="tabs" style={{ marginBottom: '24px', maxWidth: '600px' }}>
          {['All', ...statusOptions].map((tab) => (
            <button
              key={tab}
              className={`tab-btn${filter === tab ? ' active' : ''}`}
              onClick={() => setFilter(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Application Cards */}
        {filtered.length > 0 ? (
          <div className="application-grid">
            {filtered.map((app, idx) => (
              <div
                key={app._id}
                className="glass-card glass-card-hover application-card"
                style={{ animation: `fadeInUp 0.4s ease-out ${idx * 0.05}s both` }}
              >
                <div className="application-card-header">
                  <h3 className="application-card-company">{app.companyName}</h3>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button className="btn btn-icon btn-ghost" onClick={() => openEdit(app)}>
                      <FiEdit2 size={14} />
                    </button>
                    <button className="btn btn-icon btn-ghost" onClick={() => setDeleteId(app._id)} style={{ color: 'var(--danger)' }}>
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                </div>
                <p className="application-card-role">{app.role}</p>
                <p className="application-card-date">Applied: {formatDate(app.appliedDate)}</p>
                <span className={`badge ${statusBadgeClass[app.status] || 'badge-primary'}`}>
                  {app.status}
                </span>
                {app.notes && <p className="application-card-notes">{app.notes}</p>}
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon"><FiBriefcase /></div>
            <h3 className="empty-state-title">No applications found</h3>
            <p className="empty-state-text">
              {filter !== 'All' ? `No ${filter.toLowerCase()} applications. Try a different filter.` : 'Start tracking your job applications here.'}
            </p>
            {filter === 'All' && (
              <button className="btn btn-primary" onClick={openAdd}>
                <FiPlus size={16} /> Add First Application
              </button>
            )}
          </div>
        )}

        {/* Modal */}
        <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Application' : 'Add Application'}>
          <form onSubmit={handleSave}>
            <div className="form-group">
              <label className="form-label">Company Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Google"
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Role</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Frontend Developer"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Applied Date</label>
              <input
                type="date"
                className="form-input"
                value={formData.appliedDate}
                onChange={(e) => setFormData({ ...formData, appliedDate: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select
                className="form-select"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                {statusOptions.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Notes (optional)</label>
              <textarea
                className="form-input form-textarea"
                placeholder="Any additional notes..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />
            </div>
            <div className="modal-footer" style={{ padding: '16px 0 0', borderTop: 'none' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving...' : editing ? 'Update' : 'Add Application'}
              </button>
            </div>
          </form>
        </Modal>

        <ConfirmDialog
          isOpen={!!deleteId}
          onClose={() => setDeleteId(null)}
          onConfirm={handleDelete}
          title="Delete Application"
          message="Are you sure you want to delete this application?"
        />
      </div>
    </Layout>
  );
};

export default PlacementTrackerPage;
