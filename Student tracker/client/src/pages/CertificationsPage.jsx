import { useState, useEffect, useCallback } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiExternalLink, FiAward } from 'react-icons/fi';
import { toast } from 'react-toastify';
import Layout from '../components/Layout';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import { certificatesAPI } from '../services/api';

const defaultForm = { title: '', provider: '', completionDate: '', certificateLink: '' };

const CertificationsPage = () => {
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState(defaultForm);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const fetchCerts = useCallback(async () => {
    try {
      const res = await certificatesAPI.getCertificates();
      setCerts(res.data.data || []);
    } catch {
      toast.error('Failed to load certifications');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchCerts();
  }, [fetchCerts]);

  const openAdd = () => {
    setEditing(null);
    setFormData(defaultForm);
    setModalOpen(true);
  };

  const openEdit = (cert) => {
    setEditing(cert);
    setFormData({
      title: cert.title,
      provider: cert.provider,
      completionDate: cert.completionDate ? cert.completionDate.split('T')[0] : '',
      certificateLink: cert.certificateLink || '',
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) { toast.error('Title is required'); return; }
    if (!formData.provider.trim()) { toast.error('Provider is required'); return; }
    setSaving(true);
    try {
      if (editing) {
        await certificatesAPI.updateCertificate(editing._id, formData);
        toast.success('Certification updated!');
      } else {
        await certificatesAPI.addCertificate(formData);
        toast.success('Certification added!');
      }
      setModalOpen(false);
      fetchCerts();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save certification');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await certificatesAPI.deleteCertificate(deleteId);
      toast.success('Certification deleted');
      fetchCerts();
    } catch {
      toast.error('Failed to delete certification');
    }
    setDeleteId(null);
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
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
            <h1 className="page-title">Certifications</h1>
            <p className="page-subtitle">Manage your certificates and courses</p>
          </div>
          <button className="btn btn-primary" onClick={openAdd}>
            <FiPlus size={16} /> Add Certification
          </button>
        </div>

        {certs.length > 0 ? (
          <div className="cert-grid">
            {certs.map((cert, idx) => (
              <div
                key={cert._id}
                className="glass-card glass-card-hover cert-card"
                style={{ animation: `fadeInUp 0.4s ease-out ${idx * 0.05}s both` }}
              >
                <div className="cert-card-header">
                  <h3 className="cert-card-title">{cert.title}</h3>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button className="btn btn-icon btn-ghost" onClick={() => openEdit(cert)}>
                      <FiEdit2 size={14} />
                    </button>
                    <button className="btn btn-icon btn-ghost" onClick={() => setDeleteId(cert._id)} style={{ color: 'var(--danger)' }}>
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                </div>
                <div className="cert-card-provider">
                  <span className="badge badge-accent">{cert.provider}</span>
                </div>
                <p className="cert-card-date">Completed: {formatDate(cert.completionDate)}</p>
                {cert.certificateLink && (
                  <a
                    href={cert.certificateLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <FiExternalLink size={12} /> View Certificate
                  </a>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon"><FiAward /></div>
            <h3 className="empty-state-title">No certifications yet</h3>
            <p className="empty-state-text">Add your certifications and courses to build your portfolio.</p>
            <button className="btn btn-primary" onClick={openAdd}>
              <FiPlus size={16} /> Add First Certification
            </button>
          </div>
        )}

        {/* Modal */}
        <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Certification' : 'Add Certification'}>
          <form onSubmit={handleSave}>
            <div className="form-group">
              <label className="form-label">Title</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. AWS Solutions Architect"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Provider</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Coursera, Udemy, AWS"
                value={formData.provider}
                onChange={(e) => setFormData({ ...formData, provider: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Completion Date</label>
              <input
                type="date"
                className="form-input"
                value={formData.completionDate}
                onChange={(e) => setFormData({ ...formData, completionDate: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Certificate Link (optional)</label>
              <input
                type="url"
                className="form-input"
                placeholder="https://..."
                value={formData.certificateLink}
                onChange={(e) => setFormData({ ...formData, certificateLink: e.target.value })}
              />
            </div>
            <div className="modal-footer" style={{ padding: '16px 0 0', borderTop: 'none' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving...' : editing ? 'Update' : 'Add'}
              </button>
            </div>
          </form>
        </Modal>

        <ConfirmDialog
          isOpen={!!deleteId}
          onClose={() => setDeleteId(null)}
          onConfirm={handleDelete}
          title="Delete Certification"
          message="Are you sure you want to remove this certification?"
        />
      </div>
    </Layout>
  );
};

export default CertificationsPage;
