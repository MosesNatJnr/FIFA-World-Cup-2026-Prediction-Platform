import { Badge } from '../components/ui/Badge';
import { GlassCard } from '../components/ui/GlassCard';
import { Activity, Users, TrendingUp, Clock } from 'lucide-react';

export function LiveMatch() {
  const match = {
    team1: 'Brazil',
    team2: 'Argentina',
    flag1: '🇧🇷',
    flag2: '🇦🇷',
    score: [2, 1],
    stadium: 'MetLife Stadium',
    time: "67'",
  };

  const events = [
    { time: "67'", type: 'goal', team: 'Brazil', player: 'Vinicius Jr', icon: '⚽' },
    { time: "52'", type: 'goal', team: 'Argentina', player: 'Lionel Messi', icon: '⚽' },
    { time: "34'", type: 'yellow', team: 'Brazil', player: 'Casemiro', icon: '🟨' },
    { time: "23'", type: 'goal', team: 'Brazil', player: 'Neymar Jr', icon: '⚽' },
    { time: "15'", type: 'yellow', team: 'Argentina', player: 'Di Maria', icon: '🟨' },
  ];

  const stats = [
    { label: 'Possession', team1: 58, team2: 42 },
    { label: 'Shots', team1: 12, team2: 8 },
    { label: 'On Target', team1: 6, team2: 4 },
    { label: 'Corners', team1: 7, team2: 3 },
  ];

  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Live Badge */}
        <div className="mb-8">
          <Badge variant="danger" glow className="mb-4 animate-pulse">
            🔴 LIVE
          </Badge>
          <h1 className="text-4xl font-bold text-white mb-2">Live Match</h1>
          <p className="text-muted-foreground">{match.stadium}</p>
        </div>

        {/* Score Card */}
        <GlassCard gradient className="p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex flex-col items-center flex-1">
              <div className="text-6xl mb-4">{match.flag1}</div>
              <div className="text-2xl font-bold text-white text-center">{match.team1}</div>
            </div>

            <div className="flex flex-col items-center gap-4 px-8">
              <div className="flex items-center gap-4">
                <div className="text-6xl font-bold text-primary">{match.score[0]}</div>
                <div className="text-3xl font-bold text-muted-foreground">-</div>
                <div className="text-6xl font-bold text-primary">{match.score[1]}</div>
              </div>
              <Badge variant="danger" glow>
                <Clock className="w-3 h-3 inline mr-1" />
                {match.time}
              </Badge>
            </div>

            <div className="flex flex-col items-center flex-1">
              <div className="text-6xl mb-4">{match.flag2}</div>
              <div className="text-2xl font-bold text-white text-center">{match.team2}</div>
            </div>
          </div>
        </GlassCard>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Match Stats */}
          <div className="lg:col-span-2 space-y-8">
            {/* Statistics */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Match Statistics</h2>
              <GlassCard gradient className="p-6">
                <div className="space-y-6">
                  {stats.map((stat, index) => (
                    <div key={index}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-white font-semibold">{stat.team1}%</span>
                        <span className="text-muted-foreground">{stat.label}</span>
                        <span className="text-white font-semibold">{stat.team2}%</span>
                      </div>
                      <div className="relative h-2 bg-muted/30 rounded-full overflow-hidden">
                        <div
                          className="absolute left-0 h-2 bg-primary rounded-l-full"
                          style={{ width: `${stat.team1}%` }}
                        />
                        <div
                          className="absolute right-0 h-2 bg-secondary rounded-r-full"
                          style={{ width: `${stat.team2}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>

            {/* Predictions Summary */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Fan Predictions</h2>
              <GlassCard gradient className="p-6">
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 rounded-lg bg-primary/10 border border-primary/20">
                    <div className="text-3xl font-bold text-primary mb-1">42%</div>
                    <div className="text-sm text-muted-foreground">{match.team1} Win</div>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-muted/30">
                    <div className="text-3xl font-bold text-white mb-1">18%</div>
                    <div className="text-sm text-muted-foreground">Draw</div>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-secondary/10 border border-secondary/20">
                    <div className="text-3xl font-bold text-secondary mb-1">40%</div>
                    <div className="text-sm text-muted-foreground">{match.team2} Win</div>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>45,231 predictions</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    <span>Live updating</span>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>

          {/* Timeline */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Match Events</h2>
            <GlassCard gradient className="p-6">
              <div className="space-y-4">
                {events.map((event, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="text-2xl">{event.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-white">{event.time}</span>
                        <Badge variant={event.type === 'goal' ? 'primary' : 'neutral'} className="text-xs">
                          {event.type}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">{event.player}</div>
                      <div className="text-xs text-muted-foreground">{event.team}</div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}
