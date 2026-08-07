import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Trophy, Calendar, Users, Swords } from 'lucide-react';

const API_URL = 'http://localhost:5000';

const TournamentDetails = () => {
  const { id } = useParams();
  const { user } = useAuthStore();
  const [tournament, setTournament] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTournament = async () => {
      try {
        const res = await axios.get(`${API_URL}/tournaments/${id}`);
        setTournament(res.data);
      } catch (error) {
        console.error('Failed to fetch tournament', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchTournament();
  }, [id]);

  if (isLoading) return <div className="text-center p-12 text-text-muted">Loading tournament details...</div>;
  if (!tournament) return <div className="text-center p-12 text-danger">Tournament not found.</div>;

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="bg-surface border border-border rounded-2xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5 text-primary pointer-events-none">
          <Trophy className="w-64 h-64" />
        </div>
        <div className="relative z-10">
          <h1 className="text-4xl font-bold text-text-h mb-2">{tournament.title}</h1>
          <p className="text-xl text-primary font-medium">{tournament.gameName}</p>
          
          <div className="flex flex-wrap gap-6 mt-8">
            <div className="flex items-center gap-2 text-text-muted">
              <Calendar className="w-5 h-5 text-blue-500" />
              <span>{new Date(tournament.startDate).toLocaleDateString()} - {new Date(tournament.endDate).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-2 text-text-muted">
              <Users className="w-5 h-5 text-success" />
              <span>{tournament.teams?.length || 0} / {tournament.maxTeams} Teams Registered</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                tournament.status === 'Upcoming' ? 'bg-primary/20 text-primary' : 
                tournament.status === 'Ongoing' ? 'bg-success/20 text-success' : 
                'bg-border text-text-muted'
              }`}>
                {tournament.status}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-surface border border-border rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-text-h mb-4 flex items-center gap-2">
              <Swords className="w-6 h-6 text-primary" />
              Bracket / Matches
            </h2>
            <div className="bg-background border border-border rounded-lg p-12 text-center text-text-muted">
              {tournament.status === 'Upcoming' ? (
                <p>Bracket will be generated once the tournament starts.</p>
              ) : (
                <p>Bracket viewer coming soon.</p>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-surface border border-border rounded-2xl p-6">
            <h2 className="text-xl font-bold text-text-h mb-4">Participating Teams</h2>
            {tournament.teams?.length > 0 ? (
              <ul className="space-y-3">
                {tournament.teams.map((team, idx) => (
                  <li key={idx} className="flex items-center gap-3 p-3 bg-background border border-border rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-surface-hover flex items-center justify-center text-sm font-bold">
                      {team.teamName.charAt(0)}
                    </div>
                    <span className="font-medium text-text-h">{team.teamName}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-text-muted text-sm text-center py-4">No teams registered yet.</p>
            )}

            {user && tournament.status === 'Upcoming' && (
              <button className="w-full mt-6 py-3 bg-primary hover:bg-primary-hover text-white font-bold rounded-lg transition-colors">
                Register a Team
              </button>
            )}
            {!user && tournament.status === 'Upcoming' && (
              <p className="mt-4 text-sm text-center text-text-muted">Log in to register a team.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TournamentDetails;
