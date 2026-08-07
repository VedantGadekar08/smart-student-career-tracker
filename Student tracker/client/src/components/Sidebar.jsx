import { NavLink } from 'react-router-dom';
import {
  FiGrid,
  FiCode,
  FiAward,
  FiFolder,
  FiBookOpen,
  FiBriefcase,
  FiBarChart2,
  FiChevronsLeft,
  FiChevronsRight,
} from 'react-icons/fi';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: FiGrid },
  { path: '/skills', label: 'Skills', icon: FiCode },
  { path: '/certifications', label: 'Certifications', icon: FiAward },
  { path: '/projects', label: 'Projects', icon: FiFolder },
  { path: '/study-planner', label: 'Study Planner', icon: FiBookOpen },
  { path: '/placements', label: 'Placements', icon: FiBriefcase },
  { path: '/analytics', label: 'Analytics', icon: FiBarChart2 },
];

const Sidebar = ({ isOpen, collapsed, onToggle, onCollapse }) => {
  return (
    <>
      <div className={`sidebar-overlay${isOpen ? ' show' : ''}`} onClick={onToggle} />
      <aside className={`sidebar${collapsed ? ' collapsed' : ''}${isOpen ? ' open' : ''}`}>
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
              onClick={() => {
                // Close mobile sidebar on link click
                if (window.innerWidth <= 768) onToggle();
              }}
            >
              <span className="sidebar-link-icon">
                <item.icon />
              </span>
              <span className="sidebar-link-text">{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <button
          className="sidebar-toggle"
          onClick={onCollapse}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <FiChevronsRight size={18} /> : <FiChevronsLeft size={18} />}
        </button>
      </aside>
    </>
  );
};

export default Sidebar;
