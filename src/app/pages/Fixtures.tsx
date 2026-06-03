import { useState } from 'react';
import { Link } from 'react-router';
import {
  Calendar,
  Filter,
  Search,
  MapPin,
  Clock,
  Users,
  ChevronRight,
  Zap,
  TrendingUp,
  LayoutGrid,
  List,
  CheckCircle2,
  Radio,
  Trophy,
} from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { Badge } from '../components/ui/Badge';
import { GradientButton } from '../components/ui/GradientButton';

type ViewMode = 'all' | 'group' | 'schedule';

const FIXTURES = [
  {
    id: 1,
    team1: 'Brazil',
    team2: 'Argentina',
    flag1: '🇧🇷',
    flag2: '🇦🇷',
    date: 'Jun 15, 2026',
    matchDay: 'Jun 15',
    time: '3:00 PM ET',
    stadium: 'MetLife Stadium',
    location: 'New Jersey, USA',
    group: 'A',
    stage: 'Group Stage',
    predictions: 45231,
    status: 'upcoming' as const,
    win1: 42,
    draw: 28,
    win2: 30,
  },
  {
    id: 2,
    team1: 'Germany',
    team2: 'France',
    flag1: '🇩🇪',
    flag2: '🇫🇷',
    date: 'Jun 16, 2026',
    matchDay: 'Jun 16',
    time: '6:00 PM ET',
    stadium: 'AT&T Stadium',
    location: 'Dallas, Texas',
    group: 'B',
    stage: 'Group Stage',
    predictions: 42567,
    status: 'upcoming' as const,
    win1: 35,
    draw: 30,
    win2: 35,
  },
  {
    id: 3,
    team1: 'Spain',
    team2: 'England',
    flag1: '🇪🇸',
    flag2: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    date: 'Jun 17, 2026',
    matchDay: 'Jun 17',
    time: '4:30 PM ET',
    stadium: 'Rose Bowl',
    location: 'Los Angeles, CA',
    group: 'C',
    stage: 'Group Stage',
    predictions: 39876,
    status: 'upcoming' as const,
    win1: 38,
    draw: 25,
    win2: 37,
  },
  {
    id: 4,
    team1: 'Portugal',
    team2: 'Netherlands',
    flag1: '🇵🇹',
    flag2: '🇳🇱',
    date: 'Jun 12, 2026',
    matchDay: 'Jun 12',
    time: '8:00 PM ET',
    stadium: 'SoFi Stadium',
    location: 'Inglewood, CA',
    group: 'D',
    stage: 'Group Stage',
    predictions: 38945,
    status: 'live' as const,
    score1: 2,
    score2: 1,
    minute: 67,
    win1: 55,
    draw: 20,
    win2: 25,
  },
  {
    id: 5,
    team1: 'Italy',
    team2: 'Belgium',
    flag1: '🇮🇹',
    flag2: '🇧🇪',
    date: 'Jun 11, 2026',
    matchDay: 'Jun 11',
    time: '5:00 PM ET',
    stadium: 'Arrowhead Stadium',
    location: 'Kansas City, MO',
    group: 'E',
    stage: 'Group Stage',
    predictions: 35621,
    status: 'completed' as const,
    score1: 1,
    score2: 1,
    win1: 40,
    draw: 32,
    win2: 28,
  },
  {
    id: 6,
    team1: 'Mexico',
    team2: 'Croatia',
    flag1: '🇲🇽',
    flag2: '🇭🇷',
    date: 'Jun 18, 2026',
    matchDay: 'Jun 18',
    time: '7:00 PM ET',
    stadium: 'Estadio Azteca',
    location: 'Mexico City, MX',
    group: 'F',
    stage: 'Group Stage',
    predictions: 34892,
    status: 'upcoming' as const,
    win1: 44,
    draw: 26,
    win2: 30,
  },
  {
    id: 7,
    team1: 'USA',
    team2: 'Canada',
    flag1: '🇺🇸',
    flag2: '🇨🇦',
    date: 'Jun 13, 2026',
    matchDay: 'Jun 13',
    time: '2:00 PM ET',
    stadium: 'SoFi Stadium',
    location: 'Inglewood, CA',
    group: 'A',
    stage: 'Group Stage',
    predictions: 52100,
    status: 'completed' as const,
    score1: 2,
    score2: 0,
    win1: 50,
    draw: 22,
    win2: 28,
  },
  {
    id: 8,
    team1: 'Morocco',
    team2: 'Japan',
    flag1: '🇲🇦',
    flag2: '🇯🇵',
    date: 'Jun 19, 2026',
    matchDay: 'Jun 19',
    time: '9:00 AM ET',
    stadium: 'MetLife Stadium',
    location: 'New Jersey, USA',
    group: 'G',
    stage: 'Group Stage',
    predictions: 28340,
    status: 'upcoming' as const,
    win1: 36,
    draw: 29,
    win2: 35,
  },
];

const GROUP_STANDINGS: Record<
  string,
  { team: string; flag: string; p: number; w: number; d: number; l: number; gf: number; ga: number; pts: number }[]
> = {
  A: [
    { team: 'Brazil', flag: '🇧🇷', p: 1, w: 1, d: 0, l: 0, gf: 3, ga: 0, pts: 3 },
    { team: 'USA', flag: '🇺🇸', p: 1, w: 1, d: 0, l: 0, gf: 2, ga: 0, pts: 3 },
    { team: 'Argentina', flag: '🇦🇷', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
    { team: 'Canada', flag: '🇨🇦', p: 1, w: 0, d: 0, l: 1, gf: 0, ga: 2, pts: 0 },
  ],
  B: [
    { team: 'Germany', flag: '🇩🇪', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
    { team: 'France', flag: '🇫🇷', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
    { team: 'South Korea', flag: '🇰🇷', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
    { team: 'Ecuador', flag: '🇪🇨', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
  ],
  C: [
    { team: 'Spain', flag: '🇪🇸', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
    { team: 'England', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
    { team: 'Senegal', flag: '🇸🇳', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
    { team: 'Serbia', flag: '🇷🇸', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
  ],
  D: [
    { team: 'Portugal', flag: '🇵🇹', p: 1, w: 1, d: 0, l: 0, gf: 2, ga: 1, pts: 3 },
    { team: 'Netherlands', flag: '🇳🇱', p: 1, w: 0, d: 0, l: 1, gf: 1, ga: 2, pts: 0 },
    { team: 'Poland', flag: '🇵🇱', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
    { team: 'Colombia', flag: '🇨🇴', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
  ],
  E: [
    { team: 'Italy', flag: '🇮🇹', p: 1, w: 0, d: 1, l: 0, gf: 1, ga: 1, pts: 1 },
    { team: 'Belgium', flag: '🇧🇪', p: 1, w: 0, d: 1, l: 0, gf: 1, ga: 1, pts: 1 },
    { team: 'Uruguay', flag: '🇺🇾', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
    { team: 'Tunisia', flag: '🇹🇳', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
  ],
  F: [
    { team: 'Mexico', flag: '🇲🇽', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
    { team: 'Croatia', flag: '🇭🇷', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
    { team: 'Argentina', flag: '🇦🇷', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
    { team: 'Nigeria', flag: '🇳🇬', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
  ],
  G: [
    { team: 'Morocco', flag: '🇲🇦', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
    { team: 'Japan', flag: '🇯🇵', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
    { team: 'Australia', flag: '🇦🇺', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
    { team: 'Ghana', flag: '🇬🇭', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
  ],
  H: [
    { team: 'Denmark', flag: '🇩🇰', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
    { team: 'Switzerland', flag: '🇨🇭', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
    { team: 'Iran', flag: '🇮🇷', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
    { team: 'Cameroon', flag: '🇨🇲', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
  ],
};

const MATCH_DAYS = ['All', 'Jun 11', 'Jun 12', 'Jun 13', 'Jun 15', 'Jun 16', 'Jun 17', 'Jun 18', 'Jun 19'];
const GROUPS = ['All', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

function LivePulse() {
  return (
    <span className="relative flex h-2.5 w-2.5">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500" />
    </span>
  );
}

function PredictionBar({ win1, draw, win2 }: { win1: number; draw: number; win2: number }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs text-muted-foreground">
        <span style={{ color: '#00FF41' }}>{win1}%</span>
        <span className="text-white/50">Draw {draw}%</span>
        <span style={{ color: '#00D9FF' }}>{win2}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden flex">
        <div
          className="h-full rounded-l-full transition-all duration-500"
          style={{ width: `${win1}%`, background: 'linear-gradient(90deg, #00FF41, #00cc33)' }}
        />
        <div
          className="h-full"
          style={{ width: `${draw}%`, background: 'rgba(255,255,255,0.2)' }}
        />
        <div
          className="h-full rounded-r-full transition-all duration-500"
          style={{ width: `${win2}%`, background: 'linear-gradient(90deg, #00aacc, #00D9FF)' }}
        />
      </div>
    </div>
  );
}

function MatchCard({ fixture }: { fixture: (typeof FIXTURES)[0] }) {
  const isLive = fixture.status === 'live';
  const isCompleted = fixture.status === 'completed';

  return (
    <div
      className="relative rounded-xl border overflow-hidden transition-all duration-300 hover:scale-[1.01] group"
      style={{
        background: isLive
          ? 'linear-gradient(135deg, rgba(255,60,60,0.08) 0%, rgba(26,26,26,0.85) 60%)'
          : 'linear-gradient(135deg, rgba(26,26,26,0.85) 0%, rgba(26,26,26,0.6) 100%)',
        backdropFilter: 'blur(20px)',
        borderColor: isLive ? 'rgba(255,60,60,0.4)' : 'rgba(255,255,255,0.08)',
        boxShadow: isLive ? '0 0 30px rgba(255,60,60,0.15), inset 0 0 30px rgba(255,60,60,0.03)' : 'none',
      }}
    >
      {isLive && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(135deg, rgba(255,60,60,0.05) 0%, transparent 50%)' }}
        />
      )}

      <div className="relative z-10 p-5 md:p-6">
        {/* Top row: badges + time */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2 flex-wrap">
            {isLive && (
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border border-red-500/40"
                style={{ background: 'rgba(255,60,60,0.15)', color: '#ff4444' }}
              >
                <LivePulse />
                LIVE {fixture.minute}'
              </span>
            )}
            {isCompleted && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/5 border border-white/10 text-muted-foreground">
                <CheckCircle2 className="w-3 h-3" />
                Full Time
              </span>
            )}
            {!isLive && !isCompleted && (
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border"
                style={{
                  background: 'rgba(0,255,65,0.1)',
                  borderColor: 'rgba(0,255,65,0.3)',
                  color: '#00FF41',
                }}
              >
                Upcoming
              </span>
            )}
            <span className="px-2.5 py-1 rounded-full text-xs bg-white/5 border border-white/10 text-muted-foreground">
              {fixture.stage}
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs bg-white/5 border border-white/10 text-muted-foreground">
              Group {fixture.group}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground shrink-0">
            <Clock className="w-3.5 h-3.5" />
            {fixture.time}
          </div>
        </div>

        {/* Teams & Score */}
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 mb-5">
          {/* Team 1 */}
          <div className="flex flex-col items-center gap-2 text-center md:flex-row md:text-left md:items-center md:gap-3">
            <div className="text-4xl md:text-5xl drop-shadow-lg">{fixture.flag1}</div>
            <div>
              <p
                className="font-bold text-white text-base md:text-lg leading-tight"
                style={isCompleted && fixture.score1! > fixture.score2! ? { color: '#00FF41' } : {}}
              >
                {fixture.team1}
              </p>
              {(isLive || isCompleted) && (
                <p className="text-xs text-muted-foreground">
                  {fixture.win1}% win
                </p>
              )}
            </div>
          </div>

          {/* Score/VS */}
          <div className="flex flex-col items-center gap-1">
            {isLive || isCompleted ? (
              <div
                className="text-3xl md:text-4xl font-black tracking-tight"
                style={{ color: isLive ? '#ff4444' : 'white' }}
              >
                {fixture.score1} <span className="text-white/30">-</span> {fixture.score2}
              </div>
            ) : (
              <>
                <div className="text-xl font-bold text-muted-foreground">VS</div>
                <div className="text-xs text-muted-foreground">{fixture.date}</div>
              </>
            )}
          </div>

          {/* Team 2 */}
          <div className="flex flex-col items-center gap-2 text-center md:flex-row-reverse md:text-right md:items-center md:gap-3">
            <div className="text-4xl md:text-5xl drop-shadow-lg">{fixture.flag2}</div>
            <div>
              <p
                className="font-bold text-white text-base md:text-lg leading-tight"
                style={isCompleted && fixture.score2! > fixture.score1! ? { color: '#00FF41' } : {}}
              >
                {fixture.team2}
              </p>
              {(isLive || isCompleted) && (
                <p className="text-xs text-muted-foreground">
                  {fixture.win2}% win
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Prediction bar */}
        <div className="mb-5">
          <PredictionBar win1={fixture.win1} draw={fixture.draw} win2={fixture.win2} />
        </div>

        {/* Footer: venue + actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              {fixture.stadium}, {fixture.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" />
              {fixture.predictions.toLocaleString()} predictions
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {!isLive && !isCompleted && (
              <Link to="/predict">
                <GradientButton size="sm" glow>
                  Predict
                </GradientButton>
              </Link>
            )}
            {isLive && (
              <Link to={`/match/${fixture.id}`}>
                <GradientButton variant="secondary" size="sm" glow>
                  <span className="flex items-center gap-1.5">
                    <Radio className="w-3.5 h-3.5" />
                    Watch Live
                  </span>
                </GradientButton>
              </Link>
            )}
            <Link to={`/match/${fixture.id}`}>
              <GradientButton variant="outline" size="sm">
                <span className="flex items-center gap-1.5">
                  Details
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </GradientButton>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function GroupStandingsTable({
  group,
  rows,
}: {
  group: string;
  rows: (typeof GROUP_STANDINGS)['A'];
}) {
  return (
    <div
      className="rounded-xl border border-white/8 overflow-hidden"
      style={{ background: 'rgba(26,26,26,0.7)', backdropFilter: 'blur(20px)' }}
    >
      <div
        className="px-4 py-3 flex items-center justify-between"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(0,0,0,0.2)' }}
      >
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <span
            className="w-6 h-6 rounded-md flex items-center justify-center text-xs font-black"
            style={{ background: 'rgba(0,255,65,0.15)', color: '#00FF41' }}
          >
            {group}
          </span>
          Group {group}
        </h3>
        <span className="text-xs text-muted-foreground">P W D L GF GA Pts</span>
      </div>
      <div className="divide-y divide-white/5">
        {rows.map((row, i) => (
          <div
            key={row.team}
            className="px-4 py-2.5 flex items-center gap-3 hover:bg-white/3 transition-colors"
          >
            <span
              className="text-xs font-bold w-4 text-center"
              style={{ color: i < 2 ? '#00FF41' : '#A0A0A0' }}
            >
              {i + 1}
            </span>
            <span className="text-lg">{row.flag}</span>
            <span className="text-sm text-white flex-1 min-w-0 truncate">{row.team}</span>
            <div className="flex items-center gap-3 text-xs text-muted-foreground font-mono">
              <span className="w-4 text-center">{row.p}</span>
              <span className="w-4 text-center">{row.w}</span>
              <span className="w-4 text-center">{row.d}</span>
              <span className="w-4 text-center">{row.l}</span>
              <span className="w-4 text-center">{row.gf}</span>
              <span className="w-4 text-center">{row.ga}</span>
              <span
                className="w-6 text-center font-bold"
                style={{ color: i < 2 ? '#00FF41' : 'white' }}
              >
                {row.pts}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Fixtures() {
  const [view, setView] = useState<ViewMode>('all');
  const [selectedDay, setSelectedDay] = useState('All');
  const [selectedGroup, setSelectedGroup] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGroupTab, setSelectedGroupTab] = useState('A');

  const liveFixtures = FIXTURES.filter((f) => f.status === 'live');
  const totalPredictions = FIXTURES.reduce((sum, f) => sum + f.predictions, 0);
  const completedCount = FIXTURES.filter((f) => f.status === 'completed').length;
  const upcomingCount = FIXTURES.filter((f) => f.status === 'upcoming').length;

  const filteredFixtures = FIXTURES.filter((f) => {
    const dayMatch = selectedDay === 'All' || f.matchDay === selectedDay;
    const groupMatch = selectedGroup === 'All' || f.group === selectedGroup;
    const searchMatch =
      searchTerm === '' ||
      f.team1.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.team2.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.stadium.toLowerCase().includes(searchTerm.toLowerCase());
    return dayMatch && groupMatch && searchMatch;
  });

  const groupFixtures = FIXTURES.filter((f) => f.group === selectedGroupTab);

  const statCards = [
    { label: 'Total Matches', value: '104', icon: <Trophy className="w-5 h-5" />, color: '#FFD700' },
    { label: 'Live Now', value: String(liveFixtures.length), icon: <LivePulse />, color: '#ff4444' },
    { label: 'Upcoming', value: String(upcomingCount), icon: <Clock className="w-5 h-5" />, color: '#00FF41' },
    { label: 'Completed', value: String(completedCount), icon: <CheckCircle2 className="w-5 h-5" />, color: '#00D9FF' },
  ];

  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-24 md:pb-10">
      {/* Hero */}
      <div
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(180deg, rgba(0,255,65,0.04) 0%, transparent 100%)' }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
          <div className="mb-2 flex items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
              style={{ background: 'rgba(255,215,0,0.12)', color: '#FFD700', border: '1px solid rgba(255,215,0,0.25)' }}
            >
              <Trophy className="w-3 h-3" />
              FIFA World Cup 2026
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white mb-2 tracking-tight">
            Fixtures &{' '}
            <span
              style={{
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundImage: 'linear-gradient(90deg, #00FF41, #00D9FF)',
                backgroundClip: 'text',
              }}
            >
              Results
            </span>
          </h1>
          <p className="text-muted-foreground text-sm md:text-base mb-8">
            All 104 matches across USA, Canada & Mexico · June 11 – July 19, 2026
          </p>

          {/* Stat cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {statCards.map((card) => (
              <div
                key={card.label}
                className="rounded-xl p-4 border border-white/8"
                style={{ background: 'rgba(26,26,26,0.7)', backdropFilter: 'blur(20px)' }}
              >
                <div className="flex items-center gap-2 mb-2" style={{ color: card.color }}>
                  {card.icon}
                </div>
                <p className="text-2xl font-black text-white">{card.value}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{card.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 pb-8">
        {/* Live match callout */}
        {liveFixtures.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <LivePulse />
              <span className="text-sm font-bold text-red-400">Live Now</span>
            </div>
            <div className="space-y-3">
              {liveFixtures.map((f) => (
                <MatchCard key={f.id} fixture={f} />
              ))}
            </div>
          </div>
        )}

        {/* View mode toggle */}
        <div className="flex items-center gap-2 mb-5">
          {(
            [
              { id: 'all', label: 'All Matches', icon: <List className="w-4 h-4" /> },
              { id: 'group', label: 'By Group', icon: <LayoutGrid className="w-4 h-4" /> },
              { id: 'schedule', label: 'Schedule', icon: <Calendar className="w-4 h-4" /> },
            ] as { id: ViewMode; label: string; icon: React.ReactNode }[]
          ).map((v) => (
            <button
              key={v.id}
              onClick={() => setView(v.id)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200"
              style={
                view === v.id
                  ? { background: 'rgba(0,255,65,0.15)', color: '#00FF41', border: '1px solid rgba(0,255,65,0.3)' }
                  : { background: 'rgba(255,255,255,0.04)', color: '#A0A0A0', border: '1px solid rgba(255,255,255,0.08)' }
              }
            >
              {v.icon}
              <span className="hidden sm:inline">{v.label}</span>
            </button>
          ))}
          <div className="ml-auto text-xs text-muted-foreground">
            {filteredFixtures.length} match{filteredFixtures.length !== 1 ? 'es' : ''}
          </div>
        </div>

        {/* ── ALL MATCHES VIEW ── */}
        {view === 'all' && (
          <>
            {/* Filters */}
            <div
              className="rounded-xl border border-white/8 p-4 mb-6"
              style={{ background: 'rgba(26,26,26,0.7)', backdropFilter: 'blur(20px)' }}
            >
              <div className="grid sm:grid-cols-3 gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search teams or stadiums..."
                    className="w-full pl-9 pr-4 py-2.5 rounded-lg text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-1 transition-all"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                  />
                </div>
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  <select
                    value={selectedGroup}
                    onChange={(e) => setSelectedGroup(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-lg text-sm text-white appearance-none cursor-pointer focus:outline-none transition-all"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                  >
                    {GROUPS.map((g) => (
                      <option key={g} value={g} className="bg-[#1A1A1A]">
                        {g === 'All' ? 'All Groups' : `Group ${g}`}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  <select
                    value={selectedDay}
                    onChange={(e) => setSelectedDay(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-lg text-sm text-white appearance-none cursor-pointer focus:outline-none transition-all"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                  >
                    {MATCH_DAYS.map((d) => (
                      <option key={d} value={d} className="bg-[#1A1A1A]">
                        {d === 'All' ? 'All Dates' : d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {filteredFixtures.filter((f) => f.status !== 'live').map((fixture) => (
                <MatchCard key={fixture.id} fixture={fixture} />
              ))}
            </div>

            {filteredFixtures.filter((f) => f.status !== 'live').length === 0 && (
              <div className="text-center py-20">
                <Calendar className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-white mb-2">No matches found</h3>
                <p className="text-muted-foreground text-sm">Try adjusting your filters or search term.</p>
                <button
                  className="mt-4 text-sm text-primary underline"
                  onClick={() => { setSearchTerm(''); setSelectedGroup('All'); setSelectedDay('All'); }}
                >
                  Clear all filters
                </button>
              </div>
            )}
          </>
        )}

        {/* ── BY GROUP VIEW ── */}
        {view === 'group' && (
          <div>
            {/* Group tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none">
              {Object.keys(GROUP_STANDINGS).map((g) => (
                <button
                  key={g}
                  onClick={() => setSelectedGroupTab(g)}
                  className="shrink-0 w-10 h-10 rounded-lg text-sm font-black transition-all duration-200"
                  style={
                    selectedGroupTab === g
                      ? { background: 'rgba(0,255,65,0.2)', color: '#00FF41', border: '1px solid rgba(0,255,65,0.4)' }
                      : { background: 'rgba(255,255,255,0.05)', color: '#A0A0A0', border: '1px solid rgba(255,255,255,0.08)' }
                  }
                >
                  {g}
                </button>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Standings */}
              <div>
                <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-3">
                  Group {selectedGroupTab} Standings
                </h3>
                <GroupStandingsTable group={selectedGroupTab} rows={GROUP_STANDINGS[selectedGroupTab]} />
              </div>

              {/* Matches */}
              <div>
                <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-3">
                  Group {selectedGroupTab} Matches
                </h3>
                <div className="space-y-3">
                  {groupFixtures.length > 0 ? (
                    groupFixtures.map((f) => <MatchCard key={f.id} fixture={f} />)
                  ) : (
                    <div
                      className="rounded-xl border border-white/8 p-8 text-center"
                      style={{ background: 'rgba(26,26,26,0.5)' }}
                    >
                      <p className="text-muted-foreground text-sm">No matches scheduled yet for Group {selectedGroupTab}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── SCHEDULE VIEW ── */}
        {view === 'schedule' && (
          <div>
            {/* Date pills */}
            <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
              {MATCH_DAYS.map((day) => (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className="shrink-0 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 whitespace-nowrap"
                  style={
                    selectedDay === day
                      ? { background: 'rgba(0,217,255,0.15)', color: '#00D9FF', border: '1px solid rgba(0,217,255,0.35)' }
                      : { background: 'rgba(255,255,255,0.04)', color: '#A0A0A0', border: '1px solid rgba(255,255,255,0.08)' }
                  }
                >
                  {day}
                </button>
              ))}
            </div>

            {/* Grouped by day */}
            {MATCH_DAYS.filter((d) => d !== 'All' && (selectedDay === 'All' || d === selectedDay)).map((day) => {
              const dayMatches = FIXTURES.filter((f) => f.matchDay === day);
              if (dayMatches.length === 0) return null;
              return (
                <div key={day} className="mb-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="h-px flex-1"
                      style={{ background: 'linear-gradient(90deg, rgba(0,255,65,0.4), transparent)' }}
                    />
                    <span
                      className="px-4 py-1.5 rounded-full text-sm font-bold"
                      style={{ background: 'rgba(0,255,65,0.1)', color: '#00FF41', border: '1px solid rgba(0,255,65,0.2)' }}
                    >
                      {day}, 2026
                    </span>
                    <div
                      className="h-px flex-1"
                      style={{ background: 'linear-gradient(270deg, rgba(0,255,65,0.4), transparent)' }}
                    />
                  </div>
                  <div className="space-y-3">
                    {dayMatches.map((f) => (
                      <MatchCard key={f.id} fixture={f} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Predictions CTA */}
        <div
          className="mt-10 rounded-2xl p-6 md:p-8 text-center border border-primary/20"
          style={{
            background: 'linear-gradient(135deg, rgba(0,255,65,0.06) 0%, rgba(0,217,255,0.06) 100%)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <TrendingUp className="w-5 h-5" style={{ color: '#00FF41' }} />
            <span className="text-sm font-bold" style={{ color: '#00FF41' }}>
              Community Predictions
            </span>
          </div>
          <h3 className="text-xl md:text-2xl font-black text-white mb-2">
            {totalPredictions.toLocaleString()} predictions made
          </h3>
          <p className="text-muted-foreground text-sm mb-5">
            Join the community — predict match results and climb the leaderboard.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/predict">
              <GradientButton size="md" glow>
                <span className="flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  Make a Prediction
                </span>
              </GradientButton>
            </Link>
            <Link to="/leaderboard">
              <GradientButton variant="outline" size="md">
                View Leaderboard
              </GradientButton>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
