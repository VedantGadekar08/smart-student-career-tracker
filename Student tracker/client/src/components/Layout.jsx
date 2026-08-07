import { useState } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);
  const toggleCollapse = () => setSidebarCollapsed((prev) => !prev);

  return (
    <>
      <Navbar onMenuToggle={toggleSidebar} />
      <div className={`layout${sidebarCollapsed ? ' sidebar-collapsed' : ''}`}>
        <Sidebar
          isOpen={sidebarOpen}
          collapsed={sidebarCollapsed}
          onToggle={toggleSidebar}
          onCollapse={toggleCollapse}
        />
        <main className="main-content" style={{ marginLeft: sidebarCollapsed ? 'var(--sidebar-collapsed)' : undefined }}>
          {children}
        </main>
      </div>
    </>
  );
};

export default Layout;
