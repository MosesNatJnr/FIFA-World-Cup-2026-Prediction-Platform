import { Link } from 'react-router';
import { Trophy, TrendingUp, Target, Award, ChevronRight, Clock, Users, Flame } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { Badge } from '../components/ui/Badge';
import { GradientButton } from '../components/ui/GradientButton';

export function Dashboard() {
  const userStats = {
    rank: 1247,
    points: 8560,
    accuracy: 78,
    streak: 12,
  };

  const upcomingMatches = [
    { id: 1, team1: 'Brazil', team2: 'Argentina', flag1: '🇧🇷', flag2: '🇦🇷', time: '2h 30m', stadium: 'MetLife Stadium', predicted: false },
    { id: 2, team1: 'Germany', team2: 'France', flag1: '🇩🇪', flag2: '🇫🇷', time: '5h 15m', stadium: 'AT&T Stadium', predicted: true },
    { id: 3, team1: 'Spain', team2: 'England', flag1: '🇪🇸', flag2: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', time: '1d 3h', stadium: 'Rose Bowl', predicted: false },
  ];

  const recentPredictions = [
    { match: 'Portugal vs Netherlands', result: 'correct', points: 150, accuracy: 'Exact score' },
    { match: 'Italy vs Belgium', result: 'correct', points: 100, accuracy: 'Winner only' },
    { match: 'Mexico vs Croatia', result: 'pending', points: 0, accuracy: 'Pending' },
  ];

  const challenges = [
    { title: 'Perfect Week', description: 'Predict 7 matches correctly', progress: 5, total: 7, reward: '500 pts' },
    { title: 'Group Stage Master', description: 'Predict all group winners', progress: 12, total: 16, reward: '1000 pts' },
  ];

  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Welcome back, Champion! 👋</h1>
          <p className="text-muted-foreground">Here's your prediction overview</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <GlassCard gradient className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <Trophy className="w-5 h-5 text-accent" />
              <span className="text-sm text-muted-foreground">Global Rank</span>
            </div>
            <div className="text-3xl font-bold text-white">#{userStats.rank}</div>
            <div className="text-xs text-primary mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              +24 this week
            </div>
          </GlassCard>

          <GlassCard gradient className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <Target className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">Total Points</span>
            </div>
            <div className="text-3xl font-bold text-white">{userStats.points.toLocaleString()}</div>
            <div className="text-xs text-primary mt-1">+340 today</div>
          </GlassCard>

          <GlassCard gradient className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <Award className="w-5 h-5 text-secondary" />
              <span className="text-sm text-muted-foreground">Accuracy</span>
            </div>
            <div className="text-3xl font-bold text-white">{userStats.accuracy}%</div>
            <div className="text-xs text-muted-foreground mt-1">Above average</div>
          </GlassCard>

          <GlassCard gradient className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <Flame className="w-5 h-5 text-destructive" />
              <span className="text-sm text-muted-foreground">Streak</span>
            </div>
            <div className="text-3xl font-bold text-white">{userStats.streak}</div>
            <div className="text-xs text-muted-foreground mt-1">days active</div>
          </GlassCard>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Upcoming Matches */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Upcoming Matches</h2>
                <Link to="/fixtures" className="text-primary hover:text-primary/80 flex items-center gap-1 text-sm font-semibold">
                  View All
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="space-y-4">
                {upcomingMatches.map((match) => (
                  <GlassCard key={match.id} hover gradient className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <Badge variant={match.predicted ? 'success' : 'neutral'}>
                        {match.predicted ? '✓ Predicted' : 'Not Predicted'}
                      </Badge>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        {match.time}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex flex-col items-center flex-1">
                        <div className="text-4xl mb-2">{match.flag1}</div>
                        <div className="font-bold text-white text-center">{match.team1}</div>
                      </div>

                      <div className="text-xl font-bold text-muted-foreground px-4">VS</div>

                      <div className="flex flex-col items-center flex-1">
                        <div className="text-4xl mb-2">{match.flag2}</div>
                        <div className="font-bold text-white text-center">{match.team2}</div>
                      </div>
                    </div>

                    <div className="text-sm text-muted-foreground text-center mb-4">{match.stadium}</div>

                    {!match.predicted && (
                      <Link to="/predict">
                        <GradientButton className="w-full" size="sm">
                          Make Prediction
                        </GradientButton>
                      </Link>
                    )}
                  </GlassCard>
                ))}
              </div>
            </div>

            {/* Recent Predictions */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Recent Predictions</h2>
              <GlassCard gradient className="p-6">
                <div className="space-y-4">
                  {recentPredictions.map((pred, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 rounded-lg border border-white/5"
                      style={{ background: 'rgba(26, 26, 26, 0.5)' }}
                    >
                      <div>
                        <div className="font-semibold text-white mb-1">{pred.match}</div>
                        <div className="text-sm text-muted-foreground">{pred.accuracy}</div>
                      </div>
                      <div className="text-right">
                        <Badge variant={pred.result === 'correct' ? 'success' : 'neutral'}>
                          {pred.result === 'correct' ? `+${pred.points} pts` : 'Pending'}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Daily Challenges */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Challenges</h2>
              <div className="space-y-4">
                {challenges.map((challenge, index) => (
                  <GlassCard key={index} gradient className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-bold text-white mb-1">{challenge.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{challenge.description}</p>
                      </div>
                      <Badge variant="gold" glow className="ml-2">
                        {challenge.reward}
                      </Badge>
                    </div>
                    <div className="w-full bg-muted/30 rounded-full h-2 mb-2">
                      <div
                        className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all"
                        style={{ width: `${(challenge.progress / challenge.total) * 100}%` }}
                      />
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {challenge.progress} / {challenge.total}
                    </div>
                  </GlassCard>
                ))}
              </div>
            </div>

            {/* Friends Leaderboard */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Friends</h2>
                <Link to="/leaderboard" className="text-primary hover:text-primary/80 flex items-center gap-1 text-sm font-semibold">
                  View All
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              <GlassCard gradient className="p-6">
                <div className="space-y-3">
                  {[
                    { name: 'Sarah_92', points: 9240, avatar: '👩' },
                    { name: 'Mike_Striker', points: 8870, avatar: '👨' },
                    { name: 'FootballFan', points: 8560, avatar: '⚽', isYou: true },
                  ].map((friend, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="text-2xl">{friend.avatar}</div>
                      <div className="flex-1">
                        <div className="font-semibold text-white">
                          {friend.name} {friend.isYou && <span className="text-primary text-xs">(You)</span>}
                        </div>
                        <div className="text-xs text-muted-foreground">{friend.points.toLocaleString()} pts</div>
                      </div>
                      <div className="text-muted-foreground text-sm">#{index + 1}</div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
