import { Link } from 'react-router';
import { Trophy, TrendingUp, Users, Zap, Globe, Award, ChevronRight, Play } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { GradientButton } from '../components/ui/GradientButton';
import { Badge } from '../components/ui/Badge';
import { CountdownTimer } from '../components/CountdownTimer';

export function Landing() {
  const topPredictors = [
    { rank: 1, name: 'SoccerKing99', points: 15420, accuracy: 87, avatar: '👑' },
    { rank: 2, name: 'GoalMaster', points: 14890, accuracy: 85, avatar: '⚽' },
    { rank: 3, name: 'PredictPro', points: 14120, accuracy: 83, avatar: '🎯' },
  ];

  const upcomingMatches = [
    { team1: 'Brazil', team2: 'Argentina', flag1: '🇧🇷', flag2: '🇦🇷', time: 'Jun 15, 2026 • 3:00 PM', predictions: 15234 },
    { team1: 'Germany', team2: 'France', flag1: '🇩🇪', flag2: '🇫🇷', time: 'Jun 16, 2026 • 6:00 PM', predictions: 14521 },
    { team1: 'Spain', team2: 'England', flag1: '🇪🇸', flag2: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', time: 'Jun 17, 2026 • 4:30 PM', predictions: 13890 },
  ];

  const stats = [
    { icon: Users, label: 'Active Users', value: '2.4M+' },
    { icon: Trophy, label: 'Predictions Made', value: '18.6M+' },
    { icon: Globe, label: 'Countries', value: '195' },
    { icon: Award, label: 'Prizes Awarded', value: '$500K+' },
  ];

  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-24 md:pb-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 pointer-events-none" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />

        <div className="relative max-w-7xl mx-auto px-6 py-20 text-center">
          <Badge variant="gold" glow className="mb-6 animate-bounce">
            🏆 FIFA World Cup 2026
          </Badge>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent leading-tight">
            Predict. Compete. Win.
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Join millions of football fans worldwide in the ultimate World Cup prediction platform. Test your football knowledge and compete for glory.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to="/dashboard">
              <GradientButton size="lg" glow>
                <span className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Start Predicting
                </span>
              </GradientButton>
            </Link>
            <Link to="/fixtures">
              <GradientButton variant="outline" size="lg">
                <span className="flex items-center gap-2">
                  <Play className="w-5 h-5" />
                  View Fixtures
                </span>
              </GradientButton>
            </Link>
          </div>

          {/* Countdown */}
          <div className="mb-8">
            <h3 className="text-sm text-muted-foreground uppercase tracking-wider mb-4">Tournament Starts In</h3>
            <CountdownTimer />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <GlassCard key={index} hover className="p-6 text-center">
                <Icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* Featured Matches */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Featured Matches</h2>
            <p className="text-muted-foreground">Most anticipated upcoming fixtures</p>
          </div>
          <Link to="/fixtures" className="text-primary hover:text-primary/80 flex items-center gap-1 font-semibold">
            View All
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {upcomingMatches.map((match, index) => (
            <GlassCard key={index} hover gradient className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex flex-col items-center flex-1">
                  <div className="text-5xl mb-2">{match.flag1}</div>
                  <div className="font-bold text-white text-center">{match.team1}</div>
                </div>

                <div className="text-2xl font-bold text-muted-foreground px-4">VS</div>

                <div className="flex flex-col items-center flex-1">
                  <div className="text-5xl mb-2">{match.flag2}</div>
                  <div className="font-bold text-white text-center">{match.team2}</div>
                </div>
              </div>

              <div className="text-center text-sm text-muted-foreground mb-4">{match.time}</div>

              <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                <span>{match.predictions.toLocaleString()} predictions</span>
                <TrendingUp className="w-4 h-4 text-primary" />
              </div>

              <Link to="/predict">
                <GradientButton className="w-full" size="sm">
                  Make Prediction
                </GradientButton>
              </Link>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Leaderboard Preview */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Top Predictors</h2>
            <p className="text-muted-foreground">Global leaderboard champions</p>
          </div>
          <Link to="/leaderboard" className="text-primary hover:text-primary/80 flex items-center gap-1 font-semibold">
            Full Leaderboard
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <GlassCard gradient className="p-8">
          <div className="space-y-4">
            {topPredictors.map((predictor, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 rounded-lg border border-white/5 hover:border-primary/30 transition-colors"
                style={{ background: 'rgba(26, 26, 26, 0.5)' }}
              >
                <div className={`flex items-center justify-center w-12 h-12 rounded-full font-bold ${
                  index === 0 ? 'bg-accent text-accent-foreground' :
                  index === 1 ? 'bg-muted text-white' :
                  'bg-muted/50 text-muted-foreground'
                }`}>
                  #{predictor.rank}
                </div>

                <div className="text-3xl">{predictor.avatar}</div>

                <div className="flex-1">
                  <div className="font-bold text-white">{predictor.name}</div>
                  <div className="text-sm text-muted-foreground">{predictor.accuracy}% accuracy</div>
                </div>

                <div className="text-right">
                  <div className="font-bold text-primary">{predictor.points.toLocaleString()}</div>
                  <div className="text-xs text-muted-foreground">points</div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <GlassCard gradient className="p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20" />
          <div className="relative z-10">
            <Trophy className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-white mb-4">Ready to Join the Competition?</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Create your account and start making predictions. Compete with friends and win amazing prizes.
            </p>
            <Link to="/auth/signup">
              <GradientButton size="lg" glow>
                <span className="flex items-center gap-2">
                  Get Started Free
                  <ChevronRight className="w-5 h-5" />
                </span>
              </GradientButton>
            </Link>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
