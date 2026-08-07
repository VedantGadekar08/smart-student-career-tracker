import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Users, Swords } from 'lucide-react';

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-12">
      <div className="space-y-6 max-w-3xl">
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500 pb-2">
          Dominate The Arena
        </h1>
        <p className="text-xl text-text-muted md:px-12">
          The ultimate platform for esports tournaments, team management, and live brackets. Join the competitive scene today.
        </p>
        <div className="pt-8 flex items-center justify-center gap-6">
          <Link to="/register" className="px-8 py-4 bg-primary hover:bg-primary-hover text-white rounded-xl font-bold text-lg shadow-[0_0_30px_rgba(170,59,255,0.4)] hover:shadow-[0_0_40px_rgba(170,59,255,0.6)] transition-all transform hover:-translate-y-1">
            Start Competing
          </Link>
          <Link to="/tournaments" className="px-8 py-4 bg-surface hover:bg-surface-hover border border-border text-text-h rounded-xl font-bold text-lg transition-all">
            Browse Tournaments
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full pt-16">
        <FeatureCard 
          icon={<Trophy className="w-10 h-10 text-primary" />}
          title="Live Brackets"
          desc="Automated single and double elimination brackets with real-time score updates."
        />
        <FeatureCard 
          icon={<Users className="w-10 h-10 text-blue-500" />}
          title="Team Management"
          desc="Create teams, invite players, and manage your esports organization easily."
        />
        <FeatureCard 
          icon={<Swords className="w-10 h-10 text-success" />}
          title="Match Scheduling"
          desc="Seamless match scheduling and automated leaderboards for continuous play."
        />
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <div className="p-8 rounded-2xl bg-surface border border-border flex flex-col items-center text-center space-y-4 hover:border-primary/50 transition-colors group">
    <div className="p-4 bg-background rounded-full group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-text-h">{title}</h3>
    <p className="text-text-muted">{desc}</p>
  </div>
);

export default Home;
