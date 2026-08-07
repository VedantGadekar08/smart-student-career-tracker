import { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiGithub, FiFolder } from 'react-icons/fi';
import { toast } from 'react-toastify';
import Layout from '../components/Layout';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import { projectsAPI } from '../services/api';

const statusOptions = ['Planning', 'In Progress', 'Completed'];
const statusBadge = {
  Planning: 'badge-warning',
  'In Progress': 'badge-primary',
  Completed: 'badge-success',
};

const defaultForm = { projectName: '', description: '', technologies: '', githubLink: '', status: 'Planning' };

const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState(defaultForm);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const fetchProjects = async () => {
    try {
      const res = await projectsAPI.getProjects();
      setProjects(res.data.data || []);
    } catch {
      toast.error('Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchProjects();
  }, []);

  const openAdd = () => {
    setEditing(null);
    setFormData(defaultForm);
    setModalOpen(true);
  };

  const openEdit = (project) => {
    setEditing(project);
    const techs = Array.isArray(project.technologies) ? project.technologies.join(', ') : project.technologies || '';
    setFormData({
      projectName: project.projectName,
      description: project.description || '',
      technologies: techs,
      githubLink: project.githubLink || '',
      status: project.status || 'Planning',
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.projectName.trim()) { toast.error('Project name is required'); return; }
    setSaving(true);
    const payload = {
      ...formData,
      technologies: formData.technologies.split(',').map((t) => t.trim()).filter(Boolean),
    };
    try {
      if (editing) {
        await projectsAPI.updateProject(editing._id, payload);
        toast.success('Project updated!');
      } else {
        await projectsAPI.addProject(payload);
        toast.success('Project added!');
      }
      setModalOpen(false);
      fetchProjects();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save project');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await projectsAPI.deleteProject(deleteId);
      toast.success('Project deleted');
      fetchProjects();
    } catch {
      toast.error('Failed to delete project');
    }
    setDeleteId(null);
  };

  const filtered = filter === 'All' ? projects : projects.filter((p) => p.status === filter);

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
            <h1 className="page-title">Projects</h1>
            <p className="page-subtitle">Manage your project portfolio</p>
          </div>
          <button className="btn btn-primary" onClick={openAdd}>
            <FiPlus size={16} /> Add Project
          </button>
        </div>

        {/* Tabs */}
        <div className="tabs" style={{ marginBottom: '24px', maxWidth: '500px' }}>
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

        {filtered.length > 0 ? (
          <div className="project-grid">
            {filtered.map((project, idx) => {
              const techs = Array.isArray(project.technologies) ? project.technologies : [];
              return (
                <div
                  key={project._id}
                  className="glass-card glass-card-hover project-card"
                  style={{ animation: `fadeInUp 0.4s ease-out ${idx * 0.05}s both` }}
                >
                  <div className="project-card-header">
                    <h3 className="project-card-name">{project.projectName}</h3>
                    <span className={`badge ${statusBadge[project.status] || 'badge-primary'}`}>
                      {project.status}
                    </span>
                  </div>
                  {project.description && (
                    <p className="project-card-desc">{project.description}</p>
                  )}
                  {techs.length > 0 && (
                    <div className="project-card-techs">
                      {techs.map((tech, i) => (
                        <span key={i} className="tech-pill">{tech}</span>
                      ))}
                    </div>
                  )}
                  <div className="project-card-footer">
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button className="btn btn-icon btn-ghost" onClick={() => openEdit(project)}>
                        <FiEdit2 size={14} />
                      </button>
                      <button className="btn btn-icon btn-ghost" onClick={() => setDeleteId(project._id)} style={{ color: 'var(--danger)' }}>
                        <FiTrash2 size={14} />
                      </button>
                    </div>
                    {project.githubLink && (
                      <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                        <FiGithub size={12} /> GitHub
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon"><FiFolder /></div>
            <h3 className="empty-state-title">No projects found</h3>
            <p className="empty-state-text">
              {filter !== 'All' ? `No ${filter.toLowerCase()} projects. Try a different filter.` : 'Start showcasing your work by adding your first project.'}
            </p>
            {filter === 'All' && (
              <button className="btn btn-primary" onClick={openAdd}>
                <FiPlus size={16} /> Add First Project
              </button>
            )}
          </div>
        )}

        {/* Modal */}
        <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Project' : 'Add Project'}>
          <form onSubmit={handleSave}>
            <div className="form-group">
              <label className="form-label">Project Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. E-Commerce App"
                value={formData.projectName}
                onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea
                className="form-input form-textarea"
                placeholder="Describe your project..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Technologies (comma separated)</label>
              <input
                type="text"
                className="form-input"
                placeholder="React, Node.js, MongoDB"
                value={formData.technologies}
                onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">GitHub Link (optional)</label>
              <input
                type="url"
                className="form-input"
                placeholder="https://github.com/..."
                value={formData.githubLink}
                onChange={(e) => setFormData({ ...formData, githubLink: e.target.value })}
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
            <div className="modal-footer" style={{ padding: '16px 0 0', borderTop: 'none' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving...' : editing ? 'Update' : 'Add Project'}
              </button>
            </div>
          </form>
        </Modal>

        <ConfirmDialog
          isOpen={!!deleteId}
          onClose={() => setDeleteId(null)}
          onConfirm={handleDelete}
          title="Delete Project"
          message="Are you sure you want to delete this project?"
        />
      </div>
    </Layout>
  );
};

export default ProjectsPage;
