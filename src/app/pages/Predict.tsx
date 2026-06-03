import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, Plus, Minus, Trophy, Target, Zap } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { Badge } from '../components/ui/Badge';
import { GradientButton } from '../components/ui/GradientButton';

export function Predict() {
  const [homeScore, setHomeScore] = useState(0);
  const [awayScore, setAwayScore] = useState(0);
  const [bonusPredictions, setBonusPredictions] = useState({
    firstScorer: '',
    cleanSheet: '',
    possession: 50,
  });

  const match = {
    team1: 'Brazil',
    team2: 'Argentina',
    flag1: '🇧🇷',
    flag2: '🇦🇷',
    date: 'Jun 15, 2026',
    time: '3:00 PM',
    stadium: 'MetLife Stadium',
    lockTime: '2h 30m',
  };

  const players = [
    { name: 'Neymar Jr', team: 'Brazil' },
    { name: 'Vinicius Jr', team: 'Brazil' },
    { name: 'Lionel Messi', team: 'Argentina' },
    { name: 'Lautaro Martinez', team: 'Argentina' },
  ];

  const handleSubmit = () => {
    console.log('Prediction submitted:', { homeScore, awayScore, bonusPredictions });
  };

  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-24 md:pb-8">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Header */}
        <Link to="/fixtures" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Fixtures
        </Link>

        <div className="mb-8">
          <Badge variant="danger" glow className="mb-4">
            🔥 Locks in {match.lockTime}
          </Badge>
          <h1 className="text-4xl font-bold text-white mb-2">Make Your Prediction</h1>
          <p className="text-muted-foreground">Predict the score and earn bonus points</p>
        </div>

        {/* Match Card */}
        <GlassCard gradient className="p-8 mb-8">
          <div className="text-center mb-6">
            <div className="text-sm text-muted-foreground mb-2">{match.date} • {match.time}</div>
            <div className="text-sm text-muted-foreground">{match.stadium}</div>
          </div>

          {/* Teams and Score Selector */}
          <div className="flex items-center justify-between gap-8 mb-8">
            {/* Home Team */}
            <div className="flex-1 text-center">
              <div className="text-6xl mb-4">{match.flag1}</div>
              <h2 className="text-2xl font-bold text-white mb-6">{match.team1}</h2>

              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={() => setHomeScore(Math.max(0, homeScore - 1))}
                  className="w-12 h-12 rounded-full bg-input-background border border-white/10 hover:border-primary/50 transition-colors flex items-center justify-center"
                >
                  <Minus className="w-5 h-5 text-white" />
                </button>

                <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 border-2 border-primary flex items-center justify-center">
                  <span className="text-4xl font-bold text-white">{homeScore}</span>
                </div>

                <button
                  onClick={() => setHomeScore(homeScore + 1)}
                  className="w-12 h-12 rounded-full bg-input-background border border-white/10 hover:border-primary/50 transition-colors flex items-center justify-center"
                >
                  <Plus className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>

            {/* VS Divider */}
            <div className="text-3xl font-bold text-muted-foreground">VS</div>

            {/* Away Team */}
            <div className="flex-1 text-center">
              <div className="text-6xl mb-4">{match.flag2}</div>
              <h2 className="text-2xl font-bold text-white mb-6">{match.team2}</h2>

              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={() => setAwayScore(Math.max(0, awayScore - 1))}
                  className="w-12 h-12 rounded-full bg-input-background border border-white/10 hover:border-primary/50 transition-colors flex items-center justify-center"
                >
                  <Minus className="w-5 h-5 text-white" />
                </button>

                <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 border-2 border-primary flex items-center justify-center">
                  <span className="text-4xl font-bold text-white">{awayScore}</span>
                </div>

                <button
                  onClick={() => setAwayScore(awayScore + 1)}
                  className="w-12 h-12 rounded-full bg-input-background border border-white/10 hover:border-primary/50 transition-colors flex items-center justify-center"
                >
                  <Plus className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          </div>

          {/* Prediction Summary */}
          <div className="text-center p-4 rounded-lg bg-primary/10 border border-primary/20">
            <div className="text-sm text-muted-foreground mb-1">Your Prediction</div>
            <div className="text-2xl font-bold text-primary">
              {match.team1} {homeScore} - {awayScore} {match.team2}
            </div>
          </div>
        </GlassCard>

        {/* Bonus Predictions */}
        <GlassCard gradient className="p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Trophy className="w-6 h-6 text-accent" />
            <h2 className="text-2xl font-bold text-white">Bonus Predictions</h2>
            <Badge variant="gold">+200 pts each</Badge>
          </div>

          <div className="space-y-6">
            {/* First Goal Scorer */}
            <div>
              <label className="block text-sm font-semibold text-white mb-3">First Goal Scorer</label>
              <div className="grid grid-cols-2 gap-3">
                {players.map((player) => (
                  <button
                    key={player.name}
                    onClick={() => setBonusPredictions({ ...bonusPredictions, firstScorer: player.name })}
                    className={`p-4 rounded-lg border transition-all ${
                      bonusPredictions.firstScorer === player.name
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-white/10 bg-input-background text-white hover:border-primary/50'
                    }`}
                  >
                    <div className="font-semibold">{player.name}</div>
                    <div className="text-xs text-muted-foreground">{player.team}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Clean Sheet */}
            <div>
              <label className="block text-sm font-semibold text-white mb-3">Clean Sheet</label>
              <div className="grid grid-cols-3 gap-3">
                {[match.team1, match.team2, 'None'].map((option) => (
                  <button
                    key={option}
                    onClick={() => setBonusPredictions({ ...bonusPredictions, cleanSheet: option })}
                    className={`p-4 rounded-lg border transition-all ${
                      bonusPredictions.cleanSheet === option
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-white/10 bg-input-background text-white hover:border-primary/50'
                    }`}
                  >
                    <div className="font-semibold">{option}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Possession */}
            <div>
              <label className="block text-sm font-semibold text-white mb-3">
                Possession % for {match.team1}
              </label>
              <div className="space-y-3">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={bonusPredictions.possession}
                  onChange={(e) => setBonusPredictions({ ...bonusPredictions, possession: parseInt(e.target.value) })}
                  className="w-full accent-primary"
                />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{match.team1}: {bonusPredictions.possession}%</span>
                  <span className="text-muted-foreground">{match.team2}: {100 - bonusPredictions.possession}%</span>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Points Breakdown */}
        <GlassCard gradient className="p-6 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Target className="w-5 h-5 text-secondary" />
            <h3 className="font-bold text-white">Potential Points</h3>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Correct Winner</span>
              <span className="text-white font-semibold">+50 pts</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Exact Score</span>
              <span className="text-white font-semibold">+150 pts</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Bonus Predictions (3x)</span>
              <span className="text-white font-semibold">+600 pts</span>
            </div>
            <div className="border-t border-white/10 pt-2 mt-2 flex justify-between">
              <span className="text-white font-bold">Maximum Total</span>
              <span className="text-primary font-bold text-lg">+800 pts</span>
            </div>
          </div>
        </GlassCard>

        {/* Submit Button */}
        <GradientButton onClick={handleSubmit} className="w-full" size="lg" glow>
          <span className="flex items-center justify-center gap-2">
            <Zap className="w-5 h-5" />
            Submit Prediction
          </span>
        </GradientButton>
      </div>
    </div>
  );
}
