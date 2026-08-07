import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Gamepad2, LogOut, User as UserIcon } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="border-b border-border bg-surface/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <Gamepad2 className="w-8 h-8 text-primary group-hover:text-primary-hover transition-colors" />
            <span className="font-bold text-xl tracking-tight text-text-h">NexusEsports</span>
          </Link>
          
          <div className="flex items-center gap-4">
            <Link to="/tournaments" className="text-text-muted hover:text-text-h transition-colors">
              Tournaments
            </Link>
            
            {user ? (
              <div className="flex items-center gap-4 ml-4">
                <Link to="/dashboard" className="flex items-center gap-2 text-sm font-medium bg-surface-hover px-3 py-1.5 rounded-full border border-border hover:border-primary/50 transition-colors">
                  <UserIcon className="w-4 h-4" />
                  {user.name}
                </Link>
                <button 
                  onClick={handleLogout}
                  className="p-1.5 text-text-muted hover:text-danger hover:bg-danger/10 rounded-full transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3 ml-4">
                <Link to="/login" className="text-sm font-medium text-text-h hover:text-primary transition-colors">
                  Log in
                </Link>
                <Link to="/register" className="text-sm font-medium bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-hover shadow-[0_0_15px_rgba(170,59,255,0.4)] transition-all">
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
