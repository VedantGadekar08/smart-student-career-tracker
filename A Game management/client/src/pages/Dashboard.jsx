import React from 'react';
import { useAuthStore } from '../store/authStore';
import { Navigate } from 'react-router-dom';
import { Shield, Swords, Trophy } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuthStore();

  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="space-y-8">
      <div className="bg-surface border border-border rounded-2xl p-8 flex items-center gap-6">
        <div className="w-24 h-24 rounded-full bg-background border-2 border-primary flex items-center justify-center text-3xl font-bold text-primary">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 className="text-3xl font-bold text-text-h">{user.name}</h1>
          <p className="text-text-muted mt-1 flex items-center gap-2">
            <Shield className="w-4 h-4 text-primary" /> {user.role}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-surface border border-border rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Swords className="w-6 h-6 text-blue-500" />
            <h2 className="text-xl font-bold text-text-h">My Teams</h2>
          </div>
          <div className="bg-background rounded-lg p-4 text-center border border-border">
            <p className="text-text-muted">You haven't joined any teams yet.</p>
            <button className="mt-4 px-4 py-2 bg-primary/10 text-primary hover:bg-primary/20 font-medium rounded-lg transition-colors">
              Create a Team
            </button>
          </div>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Trophy className="w-6 h-6 text-success" />
            <h2 className="text-xl font-bold text-text-h">Upcoming Matches</h2>
          </div>
          <div className="bg-background rounded-lg p-4 text-center border border-border">
            <p className="text-text-muted">No upcoming matches scheduled.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
