import { Settings, Trophy, Target, TrendingUp, Award, Calendar, CheckCircle, XCircle } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { Badge } from '../components/ui/Badge';

export function Profile() {
  const user = {
    name: 'FootballFan',
    avatar: '⚽',
    email: 'fan@worldcup.com',
    joinDate: 'Jan 2026',
    favoriteTeam: 'Brazil 🇧🇷',
    rank: 1247,
    points: 8560,
    accuracy: 78,
    predictions: 145,
    correctPredictions: 113,
  };

  const badges = [
    { name: 'Early Bird', icon: '🐦', description: 'First 1000 users', earned: true },
    { name: 'Perfect Week', icon: '🎯', description: '7 correct predictions in a row', earned: true },
    { name: 'Century Club', icon: '💯', description: '100 predictions made', earned: true },
    { name: 'Golden Touch', icon: '✨', description: '10 exact score predictions', earned: false },
    { name: 'Streak Master', icon: '🔥', description: '30-day prediction streak', earned: false },
    { name: 'Tournament Winner', icon: '👑', description: 'Win the season leaderboard', earned: false },
  ];

  const recentPredictions = [
    { match: 'Brazil vs Argentina', prediction: '2-1', actual: '2-1', result: 'correct', points: 150, date: 'Jun 12' },
    { match: 'Germany vs France', prediction: '1-0', actual: '1-0', result: 'correct', points: 150, date: 'Jun 11' },
    { match: 'Spain vs England', prediction: '2-2', actual: '1-1', result: 'partial', points: 50, date: 'Jun 10' },
    { match: 'Portugal vs Netherlands', prediction: '3-1', actual: '2-1', result: 'partial', points: 50, date: 'Jun 9' },
    { match: 'Italy vs Belgium', prediction: '0-0', actual: '1-1', result: 'wrong', points: 0, date: 'Jun 8' },
  ];

  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Profile Header */}
        <GlassCard gradient className="p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-5xl border-4 border-primary/30">
              {user.avatar}
            </div>

            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold text-white mb-2">{user.name}</h1>
              <p className="text-muted-foreground mb-4">{user.email}</p>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                <Badge variant="gold">Global Rank #{user.rank}</Badge>
                <Badge variant="primary">{user.points.toLocaleString()} pts</Badge>
                <Badge variant="secondary">{user.accuracy}% accuracy</Badge>
                <Badge variant="neutral">Joined {user.joinDate}</Badge>
              </div>
            </div>

            <button className="px-6 py-3 rounded-lg bg-input-background border border-white/10 hover:border-primary/50 transition-colors text-white flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Edit Profile
            </button>
          </div>
        </GlassCard>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Stats Overview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <GlassCard gradient className="p-6 text-center">
                <Target className="w-8 h-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{user.predictions}</div>
                <div className="text-xs text-muted-foreground">Predictions</div>
              </GlassCard>

              <GlassCard gradient className="p-6 text-center">
                <CheckCircle className="w-8 h-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{user.correctPredictions}</div>
                <div className="text-xs text-muted-foreground">Correct</div>
              </GlassCard>

              <GlassCard gradient className="p-6 text-center">
                <TrendingUp className="w-8 h-8 text-secondary mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{user.accuracy}%</div>
                <div className="text-xs text-muted-foreground">Accuracy</div>
              </GlassCard>

              <GlassCard gradient className="p-6 text-center">
                <Trophy className="w-8 h-8 text-accent mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">#{user.rank}</div>
                <div className="text-xs text-muted-foreground">Rank</div>
              </GlassCard>
            </div>

            {/* Recent Predictions */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Recent Predictions</h2>
              <GlassCard gradient className="p-6">
                <div className="space-y-3">
                  {recentPredictions.map((pred, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 rounded-lg border border-white/5"
                      style={{ background: 'rgba(26, 26, 26, 0.5)' }}
                    >
                      <div className="flex-1">
                        <div className="font-semibold text-white mb-1">{pred.match}</div>
                        <div className="text-sm text-muted-foreground flex items-center gap-3">
                          <span>Predicted: {pred.prediction}</span>
                          <span>•</span>
                          <span>Actual: {pred.actual}</span>
                        </div>
                      </div>

                      <div className="text-right flex items-center gap-4">
                        <div>
                          <Badge
                            variant={
                              pred.result === 'correct' ? 'success' :
                              pred.result === 'partial' ? 'secondary' :
                              'neutral'
                            }
                          >
                            {pred.result === 'correct' ? (
                              <span className="flex items-center gap-1">
                                <CheckCircle className="w-3 h-3" />
                                +{pred.points} pts
                              </span>
                            ) : pred.result === 'partial' ? (
                              `+${pred.points} pts`
                            ) : (
                              <span className="flex items-center gap-1">
                                <XCircle className="w-3 h-3" />
                                0 pts
                              </span>
                            )}
                          </Badge>
                        </div>
                        <span className="text-xs text-muted-foreground w-12">{pred.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Favorite Team */}
            <GlassCard gradient className="p-6">
              <h3 className="font-bold text-white mb-4">Favorite Team</h3>
              <div className="flex items-center gap-3">
                <div className="text-4xl">🇧🇷</div>
                <div>
                  <div className="font-bold text-white">Brazil</div>
                  <div className="text-sm text-muted-foreground">Group A</div>
                </div>
              </div>
            </GlassCard>

            {/* Badges */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Achievements</h2>
              <div className="grid grid-cols-2 gap-3">
                {badges.map((badge, index) => (
                  <GlassCard
                    key={index}
                    gradient={badge.earned}
                    className={`p-4 text-center ${badge.earned ? 'border-primary/30' : 'opacity-50'}`}
                  >
                    <div className="text-3xl mb-2">{badge.icon}</div>
                    <div className="text-sm font-bold text-white mb-1">{badge.name}</div>
                    <div className="text-xs text-muted-foreground">{badge.description}</div>
                  </GlassCard>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
