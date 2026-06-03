import { useState } from 'react';
import { Trophy, Medal, Award, TrendingUp, Users, Globe } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { Badge } from '../components/ui/Badge';

export function Leaderboard() {
  const [activeTab, setActiveTab] = useState<'global' | 'friends' | 'weekly'>('global');

  const globalLeaderboard = [
    { rank: 1, name: 'SoccerKing99', avatar: '👑', points: 15420, accuracy: 87, streak: 15, badges: 12 },
    { rank: 2, name: 'GoalMaster', avatar: '⚽', points: 14890, accuracy: 85, streak: 12, badges: 10 },
    { rank: 3, name: 'PredictPro', avatar: '🎯', points: 14120, accuracy: 83, streak: 10, badges: 9 },
    { rank: 4, name: 'FootballFan', avatar: '🏆', points: 13560, accuracy: 81, streak: 8, badges: 8 },
    { rank: 5, name: 'WorldCupLegend', avatar: '🌟', points: 12890, accuracy: 79, streak: 7, badges: 7 },
  ];

  const friendsLeaderboard = [
    { rank: 1, name: 'Sarah_92', avatar: '👩', points: 9240, accuracy: 84, isYou: false },
    { rank: 2, name: 'Mike_Striker', avatar: '👨', points: 8870, accuracy: 82, isYou: false },
    { rank: 3, name: 'You', avatar: '⚡', points: 8560, accuracy: 78, isYou: true },
    { rank: 4, name: 'Alex_Goals', avatar: '🎮', points: 7890, accuracy: 75, isYou: false },
  ];

  const data = activeTab === 'global' ? globalLeaderboard : activeTab === 'friends' ? friendsLeaderboard : globalLeaderboard;

  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Leaderboard</h1>
          <p className="text-muted-foreground">Top predictors worldwide</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto">
          {[
            { id: 'global', label: 'Global', icon: Globe },
            { id: 'friends', label: 'Friends', icon: Users },
            { id: 'weekly', label: 'This Week', icon: TrendingUp },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-input-background text-muted-foreground hover:text-white border border-white/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Top 3 Podium */}
        {activeTab === 'global' && (
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {globalLeaderboard.slice(0, 3).map((user, index) => (
              <GlassCard
                key={index}
                gradient
                className={`p-6 text-center ${index === 0 ? 'md:order-2 scale-105' : index === 1 ? 'md:order-1' : 'md:order-3'}`}
              >
                <div className="relative mb-4">
                  <div className="text-6xl mx-auto">{user.avatar}</div>
                  <div
                    className={`absolute -top-2 -right-2 w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      index === 0 ? 'bg-accent text-accent-foreground' :
                      index === 1 ? 'bg-muted text-white' :
                      'bg-muted/50 text-muted-foreground'
                    }`}
                  >
                    {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{user.name}</h3>
                <div className="text-3xl font-bold text-primary mb-2">{user.points.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground mb-4">{user.accuracy}% accuracy</div>
                <div className="flex justify-center gap-2">
                  <Badge variant="gold">{user.badges} badges</Badge>
                  <Badge variant="primary">{user.streak} day streak</Badge>
                </div>
              </GlassCard>
            ))}
          </div>
        )}

        {/* Full Leaderboard */}
        <GlassCard gradient className="p-6">
          <div className="space-y-3">
            {data.map((user, index) => (
              <div
                key={index}
                className={`flex items-center gap-4 p-4 rounded-lg border transition-colors ${
                  user.isYou
                    ? 'border-primary bg-primary/10'
                    : 'border-white/5 hover:border-primary/30'
                }`}
                style={{ background: user.isYou ? undefined : 'rgba(26, 26, 26, 0.5)' }}
              >
                {/* Rank */}
                <div
                  className={`flex items-center justify-center w-12 h-12 rounded-full font-bold ${
                    user.rank === 1 ? 'bg-accent text-accent-foreground' :
                    user.rank === 2 ? 'bg-muted text-white' :
                    user.rank === 3 ? 'bg-muted/50 text-muted-foreground' :
                    'bg-muted/30 text-muted-foreground'
                  }`}
                >
                  #{user.rank}
                </div>

                {/* Avatar */}
                <div className="text-3xl">{user.avatar}</div>

                {/* Info */}
                <div className="flex-1">
                  <div className="font-bold text-white flex items-center gap-2">
                    {user.name}
                    {user.isYou && <Badge variant="primary">You</Badge>}
                  </div>
                  <div className="text-sm text-muted-foreground">{user.accuracy}% accuracy</div>
                </div>

                {/* Points */}
                <div className="text-right">
                  <div className="font-bold text-primary text-xl">{user.points.toLocaleString()}</div>
                  <div className="text-xs text-muted-foreground">points</div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
