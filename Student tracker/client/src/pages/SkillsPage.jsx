import { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiCode } from 'react-icons/fi';
import { toast } from 'react-toastify';
import Layout from '../components/Layout';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import { skillsAPI } from '../services/api';

const levels = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];
const categories = ['Frontend', 'Backend', 'Database', 'DevOps', 'Mobile', 'Design', 'Data Science', 'Other'];
const levelPercent = { Beginner: 25, Intermediate: 50, Advanced: 75, Expert: 100 };
const levelColor = {
  Beginner: 'hsl(36,95%,55%)',
  Intermediate: 'hsl(250,84%,54%)',
  Advanced: 'hsl(172,66%,50%)',
  Expert: 'hsl(152,69%,45%)',
};

const defaultForm = { skillName: '', level: 'Beginner', category: 'Frontend' };

const SkillsPage = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [formData, setFormData] = useState(defaultForm);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const fetchSkills = async () => {
    try {
      const res = await skillsAPI.getSkills();
      setSkills(res.data.data || []);
    } catch {
      toast.error('Failed to load skills');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchSkills();
  }, []);

  const openAdd = () => {
    setEditingSkill(null);
    setFormData(defaultForm);
    setModalOpen(true);
  };

  const openEdit = (skill) => {
    setEditingSkill(skill);
    setFormData({ skillName: skill.skillName, level: skill.level, category: skill.category || 'Other' });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.skillName.trim()) {
      toast.error('Skill name is required');
      return;
    }
    setSaving(true);
    try {
      if (editingSkill) {
        await skillsAPI.updateSkill(editingSkill._id, formData);
        toast.success('Skill updated!');
      } else {
        await skillsAPI.addSkill(formData);
        toast.success('Skill added!');
      }
      setModalOpen(false);
      fetchSkills();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save skill');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await skillsAPI.deleteSkill(deleteId);
      toast.success('Skill deleted');
      fetchSkills();
    } catch {
      toast.error('Failed to delete skill');
    }
    setDeleteId(null);
  };

  const filtered = skills.filter(
    (s) =>
      s.skillName.toLowerCase().includes(search.toLowerCase()) ||
      (s.category && s.category.toLowerCase().includes(search.toLowerCase()))
  );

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
            <h1 className="page-title">My Skills</h1>
            <p className="page-subtitle">Track and manage your technical skills</p>
          </div>
          <button className="btn btn-primary" onClick={openAdd}>
            <FiPlus size={16} /> Add Skill
          </button>
        </div>

        {/* Search */}
        <div className="search-bar" style={{ marginBottom: '24px' }}>
          <FiSearch className="icon" />
          <input
            type="text"
            placeholder="Search skills..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Skills Grid */}
        {filtered.length > 0 ? (
          <div className="skills-grid">
            {filtered.map((skill, idx) => (
              <div
                key={skill._id}
                className="glass-card glass-card-hover skill-card"
                style={{ animation: `fadeInUp 0.4s ease-out ${idx * 0.05}s both` }}
              >
                <div className="skill-card-header">
                  <div>
                    <h3 className="skill-card-name">{skill.skillName}</h3>
                    {skill.category && (
                      <span className="badge badge-primary" style={{ marginTop: '6px' }}>
                        {skill.category}
                      </span>
                    )}
                  </div>
                  <div className="skill-card-actions">
                    <button className="btn btn-icon btn-ghost" onClick={() => openEdit(skill)}>
                      <FiEdit2 size={14} />
                    </button>
                    <button className="btn btn-icon btn-ghost" onClick={() => setDeleteId(skill._id)} style={{ color: 'var(--danger)' }}>
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                </div>
                <div className="skill-card-level">
                  <div className="skill-card-level-label">
                    <span>{skill.level}</span>
                    <span>{levelPercent[skill.level] || 0}%</span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-bar-fill"
                      style={{
                        width: `${levelPercent[skill.level] || 0}%`,
                        background: `linear-gradient(90deg, ${levelColor[skill.level] || 'var(--primary)'}, ${levelColor[skill.level] || 'var(--primary)'}aa)`,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon"><FiCode /></div>
            <h3 className="empty-state-title">No skills found</h3>
            <p className="empty-state-text">
              {search ? 'No skills match your search. Try a different query.' : 'Start building your skill portfolio by adding your first skill.'}
            </p>
            {!search && (
              <button className="btn btn-primary" onClick={openAdd}>
                <FiPlus size={16} /> Add Your First Skill
              </button>
            )}
          </div>
        )}

        {/* Add/Edit Modal */}
        <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingSkill ? 'Edit Skill' : 'Add Skill'}>
          <form onSubmit={handleSave}>
            <div className="form-group">
              <label className="form-label">Skill Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. React.js"
                value={formData.skillName}
                onChange={(e) => setFormData({ ...formData, skillName: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Proficiency Level</label>
              <select
                className="form-select"
                value={formData.level}
                onChange={(e) => setFormData({ ...formData, level: e.target.value })}
              >
                {levels.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select
                className="form-select"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="modal-footer" style={{ padding: '16px 0 0', borderTop: 'none' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving...' : editingSkill ? 'Update' : 'Add Skill'}
              </button>
            </div>
          </form>
        </Modal>

        {/* Delete Confirm */}
        <ConfirmDialog
          isOpen={!!deleteId}
          onClose={() => setDeleteId(null)}
          onConfirm={handleDelete}
          title="Delete Skill"
          message="Are you sure you want to delete this skill? This action cannot be undone."
        />
      </div>
    </Layout>
  );
};

export default SkillsPage;
