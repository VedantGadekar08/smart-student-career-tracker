import React from 'react';
import Navbar from './Navbar';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-text">
      <Navbar />
      <main className="flex-grow w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <Outlet />
      </main>
      <footer className="border-t border-border py-8 text-center text-sm text-text-muted">
        <p>&copy; {new Date().getFullYear()} NexusEsports. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Layout;
