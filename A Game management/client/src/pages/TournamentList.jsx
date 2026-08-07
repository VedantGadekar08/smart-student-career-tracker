import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Trophy, Calendar, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const API_URL = 'http://localhost:5000';

const TournamentList = () => {
  const [tournaments, setTournaments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTournaments = async () => {
      try {
        const res = await axios.get(`${API_URL}/tournaments`);
        setTournaments(res.data);
      } catch (error) {
        console.error('Failed to fetch tournaments', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchTournaments();
  }, []);

  if (isLoading) {
    return <div className="text-center p-12 text-text-muted">Loading tournaments...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold text-text-h">Tournaments</h1>
          <p className="text-text-muted mt-2">Discover and join upcoming events</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tournaments.map((tournament) => (
          <Link key={tournament._id} to={`/tournaments/${tournament._id}`} className="group block">
            <div className="bg-surface border border-border rounded-2xl p-6 transition-all hover:border-primary/50 hover:shadow-[0_0_20px_rgba(170,59,255,0.15)] h-full flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-background rounded-xl text-primary group-hover:scale-110 transition-transform">
                  <Trophy className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text-h">{tournament.title}</h3>
                  <p className="text-sm text-text-muted">{tournament.gameName}</p>
                </div>
              </div>
              
              <div className="mt-auto pt-4 space-y-2 border-t border-border">
                <div className="flex items-center gap-2 text-sm text-text-muted">
                  <Calendar className="w-4 h-4" />
                  <span>Starts: {new Date(tournament.startDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-text-muted">
                    <Users className="w-4 h-4" />
                    <span>{tournament.teams?.length || 0} / {tournament.maxTeams} Teams</span>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-bold ${
                    tournament.status === 'Upcoming' ? 'bg-primary/20 text-primary' : 
                    tournament.status === 'Ongoing' ? 'bg-success/20 text-success' : 
                    'bg-border text-text-muted'
                  }`}>
                    {tournament.status}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}

        {tournaments.length === 0 && (
          <div className="col-span-full text-center p-12 bg-surface border border-border rounded-2xl text-text-muted">
            No tournaments available right now.
          </div>
        )}
      </div>
    </div>
  );
};

export default TournamentList;
