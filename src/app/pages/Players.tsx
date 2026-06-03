import { useState } from 'react';
import { Search, Users, TrendingUp, Award } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { Badge } from '../components/ui/Badge';

export function Players() {
  const [searchTerm, setSearchTerm] = useState('');

  const players = [
    { name: 'Lionel Messi', team: 'Argentina', flag: '🇦🇷', position: 'Forward', goals: 8, assists: 6, rating: 9.5, status: 'Fit' },
    { name: 'Kylian Mbappé', team: 'France', flag: '🇫🇷', position: 'Forward', goals: 7, assists: 4, rating: 9.3, status: 'Fit' },
    { name: 'Neymar Jr', team: 'Brazil', flag: '🇧🇷', position: 'Forward', goals: 6, assists: 8, rating: 9.1, status: 'Fit' },
    { name: 'Cristiano Ronaldo', team: 'Portugal', flag: '🇵🇹', position: 'Forward', goals: 5, assists: 3, rating: 8.9, status: 'Fit' },
    { name: 'Kevin De Bruyne', team: 'Belgium', flag: '🇧🇪', position: 'Midfielder', goals: 3, assists: 10, rating: 8.8, status: 'Injured' },
    { name: 'Virgil van Dijk', team: 'Netherlands', flag: '🇳🇱', position: 'Defender', goals: 1, assists: 2, rating: 8.7, status: 'Fit' },
  ];

  const filteredPlayers = players.filter((player) =>
    player.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    player.team.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">World Cup Players</h1>
          <p className="text-muted-foreground">Top performers and player stats</p>
        </div>

        {/* Search */}
        <GlassCard gradient className="p-6 mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search players or teams..."
              className="w-full pl-10 pr-4 py-3 bg-input-background border border-white/10 rounded-lg text-white focus:border-primary focus:outline-none transition-colors"
            />
          </div>
        </GlassCard>

        {/* Players Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlayers.map((player, index) => (
            <GlassCard key={index} hover gradient className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-2xl">
                    {player.flag}
                  </div>
                  <div>
                    <h3 className="font-bold text-white">{player.name}</h3>
                    <p className="text-sm text-muted-foreground">{player.team}</p>
                  </div>
                </div>
                <Badge variant={player.status === 'Fit' ? 'success' : 'danger'}>
                  {player.status}
                </Badge>
              </div>

              <div className="mb-4">
                <Badge variant="neutral">{player.position}</Badge>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                  <div className="text-xl font-bold text-primary">{player.goals}</div>
                  <div className="text-xs text-muted-foreground">Goals</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-secondary">{player.assists}</div>
                  <div className="text-xs text-muted-foreground">Assists</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-accent">{player.rating}</div>
                  <div className="text-xs text-muted-foreground">Rating</div>
                </div>
              </div>

              {/* Impact Meter */}
              <div>
                <div className="flex justify-between text-xs text-muted-foreground mb-2">
                  <span>Impact</span>
                  <span>{player.rating}/10</span>
                </div>
                <div className="w-full bg-muted/30 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all"
                    style={{ width: `${(player.rating / 10) * 100}%` }}
                  />
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
