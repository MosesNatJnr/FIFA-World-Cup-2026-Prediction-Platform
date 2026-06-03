import { useState } from 'react';
import { Link } from 'react-router';
import {
  Search,
  Trophy,
  ChevronRight,
  Shield,
  Star,
  TrendingUp,
  LayoutGrid,
  List,
  Users,
  Target,
} from 'lucide-react';
import { GradientButton } from '../components/ui/GradientButton';

type ViewMode = 'cards' | 'groups' | 'rankings';
type Confederation = 'All' | 'UEFA' | 'CONMEBOL' | 'CONCACAF' | 'CAF' | 'AFC' | 'OFC';

interface Team {
  name: string;
  flag: string;
  group: string;
  ranking: number;
  confederation: Confederation;
  coach: string;
  keyPlayer: string;
  p: number;
  w: number;
  d: number;
  l: number;
  gf: number;
  ga: number;
  pts: number;
  form: ('W' | 'D' | 'L')[];
  odds: number; // championship odds %
  style: string; // playing style tag
}

const TEAMS: Team[] = [
  // Group A
  { name: 'Brazil', flag: '🇧🇷', group: 'A', ranking: 1, confederation: 'CONMEBOL', coach: 'Dorival Júnior', keyPlayer: 'Vinicius Jr.', p: 1, w: 1, d: 0, l: 0, gf: 3, ga: 0, pts: 3, form: ['W', 'W', 'W'], odds: 14.5, style: 'Attacking' },
  { name: 'Argentina', flag: '🇦🇷', group: 'A', ranking: 2, confederation: 'CONMEBOL', coach: 'Lionel Scaloni', keyPlayer: 'Lionel Messi', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: ['W', 'D', 'W'], odds: 13.0, style: 'Balanced' },
  { name: 'USA', flag: '🇺🇸', group: 'A', ranking: 11, confederation: 'CONCACAF', coach: 'Mauricio Pochettino', keyPlayer: 'Christian Pulisic', p: 1, w: 1, d: 0, l: 0, gf: 2, ga: 0, pts: 3, form: ['W', 'W', 'D'], odds: 3.5, style: 'Pressing' },
  { name: 'Canada', flag: '🇨🇦', group: 'A', ranking: 38, confederation: 'CONCACAF', coach: 'Jesse Marsch', keyPlayer: 'Alphonso Davies', p: 1, w: 0, d: 0, l: 1, gf: 0, ga: 2, pts: 0, form: ['D', 'W', 'L'], odds: 0.8, style: 'Physical' },

  // Group B
  { name: 'Germany', flag: '🇩🇪', group: 'B', ranking: 3, confederation: 'UEFA', coach: 'Julian Nagelsmann', keyPlayer: 'Jamal Musiala', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: ['W', 'W', 'W'], odds: 10.5, style: 'Structured' },
  { name: 'France', flag: '🇫🇷', group: 'B', ranking: 4, confederation: 'UEFA', coach: 'Didier Deschamps', keyPlayer: 'Kylian Mbappé', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: ['W', 'L', 'W'], odds: 12.0, style: 'Counter-attack' },
  { name: 'Japan', flag: '🇯🇵', group: 'B', ranking: 17, confederation: 'AFC', coach: 'Hajime Moriyasu', keyPlayer: 'Takumi Minamino', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: ['W', 'D', 'L'], odds: 1.5, style: 'Disciplined' },
  { name: 'South Korea', flag: '🇰🇷', group: 'B', ranking: 22, confederation: 'AFC', coach: 'Hong Myung-bo', keyPlayer: 'Son Heung-min', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: ['D', 'W', 'D'], odds: 1.2, style: 'Balanced' },

  // Group C
  { name: 'Spain', flag: '🇪🇸', group: 'C', ranking: 5, confederation: 'UEFA', coach: 'Luis de la Fuente', keyPlayer: 'Lamine Yamal', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: ['D', 'W', 'W'], odds: 11.5, style: 'Tiki-Taka' },
  { name: 'England', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', group: 'C', ranking: 6, confederation: 'UEFA', coach: 'Lee Carsley', keyPlayer: 'Jude Bellingham', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: ['W', 'W', 'L'], odds: 8.0, style: 'High Press' },
  { name: 'Senegal', flag: '🇸🇳', group: 'C', ranking: 20, confederation: 'CAF', coach: 'Aliou Cissé', keyPlayer: 'Sadio Mané', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: ['W', 'W', 'D'], odds: 1.0, style: 'Physical' },
  { name: 'Serbia', flag: '🇷🇸', group: 'C', ranking: 25, confederation: 'UEFA', coach: 'Dragan Stojković', keyPlayer: 'Dušan Vlahović', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: ['L', 'W', 'D'], odds: 0.5, style: 'Defensive' },

  // Group D
  { name: 'Portugal', flag: '🇵🇹', group: 'D', ranking: 7, confederation: 'UEFA', coach: 'Roberto Martínez', keyPlayer: 'Cristiano Ronaldo', p: 1, w: 1, d: 0, l: 0, gf: 2, ga: 1, pts: 3, form: ['W', 'D', 'W'], odds: 9.0, style: 'Balanced' },
  { name: 'Netherlands', flag: '🇳🇱', group: 'D', ranking: 8, confederation: 'UEFA', coach: 'Ronald Koeman', keyPlayer: 'Virgil van Dijk', p: 1, w: 0, d: 0, l: 1, gf: 1, ga: 2, pts: 0, form: ['W', 'L', 'W'], odds: 6.0, style: 'Total Football' },
  { name: 'Poland', flag: '🇵🇱', group: 'D', ranking: 26, confederation: 'UEFA', coach: 'Michał Probierz', keyPlayer: 'Robert Lewandowski', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: ['D', 'L', 'W'], odds: 1.0, style: 'Counter-attack' },
  { name: 'Colombia', flag: '🇨🇴', group: 'D', ranking: 14, confederation: 'CONMEBOL', coach: 'Néstor Lorenzo', keyPlayer: 'James Rodríguez', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: ['W', 'W', 'D'], odds: 2.0, style: 'Attacking' },

  // Group E
  { name: 'Italy', flag: '🇮🇹', group: 'E', ranking: 9, confederation: 'UEFA', coach: 'Luciano Spalletti', keyPlayer: 'Federico Chiesa', p: 1, w: 0, d: 1, l: 0, gf: 1, ga: 1, pts: 1, form: ['D', 'W', 'D'], odds: 7.0, style: 'Tactical' },
  { name: 'Belgium', flag: '🇧🇪', group: 'E', ranking: 12, confederation: 'UEFA', coach: 'Domenico Tedesco', keyPlayer: 'Kevin De Bruyne', p: 1, w: 0, d: 1, l: 0, gf: 1, ga: 1, pts: 1, form: ['W', 'D', 'W'], odds: 4.0, style: 'Balanced' },
  { name: 'Uruguay', flag: '🇺🇾', group: 'E', ranking: 15, confederation: 'CONMEBOL', coach: 'Marcelo Bielsa', keyPlayer: 'Darwin Núñez', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: ['W', 'W', 'L'], odds: 2.5, style: 'Garra Charrúa' },
  { name: 'Tunisia', flag: '🇹🇳', group: 'E', ranking: 30, confederation: 'CAF', coach: 'Jalel Kadri', keyPlayer: 'Youssef Msakni', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: ['L', 'D', 'W'], odds: 0.3, style: 'Defensive' },

  // Group F
  { name: 'Mexico', flag: '🇲🇽', group: 'F', ranking: 16, confederation: 'CONCACAF', coach: 'Javier Aguirre', keyPlayer: 'Hirving Lozano', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: ['W', 'D', 'W'], odds: 1.5, style: 'Compact' },
  { name: 'Croatia', flag: '🇭🇷', group: 'F', ranking: 10, confederation: 'UEFA', coach: 'Zlatko Dalić', keyPlayer: 'Luka Modrić', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: ['D', 'W', 'D'], odds: 3.5, style: 'Midfield-dominant' },
  { name: 'Morocco', flag: '🇲🇦', group: 'F', ranking: 13, confederation: 'CAF', coach: 'Walid Regragui', keyPlayer: 'Achraf Hakimi', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: ['W', 'W', 'W'], odds: 3.0, style: 'Solid Defense' },
  { name: 'Nigeria', flag: '🇳🇬', group: 'F', ranking: 28, confederation: 'CAF', coach: 'Augustine Eguavoen', keyPlayer: 'Victor Osimhen', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: ['W', 'L', 'D'], odds: 0.8, style: 'Fast & Direct' },

  // Group G
  { name: 'Denmark', flag: '🇩🇰', group: 'G', ranking: 18, confederation: 'UEFA', coach: 'Kasper Hjulmand', keyPlayer: 'Christian Eriksen', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: ['D', 'W', 'W'], odds: 2.0, style: 'Disciplined' },
  { name: 'Switzerland', flag: '🇨🇭', group: 'G', ranking: 19, confederation: 'UEFA', coach: 'Murat Yakin', keyPlayer: 'Granit Xhaka', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: ['W', 'D', 'W'], odds: 1.5, style: 'Balanced' },
  { name: 'Iran', flag: '🇮🇷', group: 'G', ranking: 23, confederation: 'AFC', coach: 'Amir Ghalenoei', keyPlayer: 'Mehdi Taremi', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: ['L', 'D', 'W'], odds: 0.4, style: 'Defensive' },
  { name: 'Cameroon', flag: '🇨🇲', group: 'G', ranking: 32, confederation: 'CAF', coach: 'Marc Brys', keyPlayer: 'André Onana', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: ['W', 'L', 'D'], odds: 0.3, style: 'Athletic' },

  // Group H
  { name: 'Australia', flag: '🇦🇺', group: 'H', ranking: 24, confederation: 'AFC', coach: 'Tony Popovic', keyPlayer: 'Mathew Leckie', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: ['W', 'D', 'L'], odds: 0.5, style: 'High Intensity' },
  { name: 'Ghana', flag: '🇬🇭', group: 'H', ranking: 35, confederation: 'CAF', coach: 'Otto Addo', keyPlayer: 'Mohammed Kudus', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: ['D', 'W', 'L'], odds: 0.4, style: 'Fast' },
  { name: 'Ecuador', flag: '🇪🇨', group: 'H', ranking: 21, confederation: 'CONMEBOL', coach: 'Félix Sánchez', keyPlayer: 'Enner Valencia', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: ['W', 'D', 'W'], odds: 1.0, style: 'Organized' },
  { name: 'Qatar', flag: '🇶🇦', group: 'H', ranking: 37, confederation: 'AFC', coach: 'Marquez López', keyPlayer: 'Akram Afif', p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: ['L', 'L', 'D'], odds: 0.2, style: 'Defensive' },
];

const CONFEDERATION_COLORS: Record<string, { color: string; bg: string; border: string }> = {
  UEFA: { color: '#00D9FF', bg: 'rgba(0,217,255,0.12)', border: 'rgba(0,217,255,0.3)' },
  CONMEBOL: { color: '#00FF41', bg: 'rgba(0,255,65,0.12)', border: 'rgba(0,255,65,0.3)' },
  CONCACAF: { color: '#FFD700', bg: 'rgba(255,215,0,0.12)', border: 'rgba(255,215,0,0.3)' },
  CAF: { color: '#FF6B35', bg: 'rgba(255,107,53,0.12)', border: 'rgba(255,107,53,0.3)' },
  AFC: { color: '#A855F7', bg: 'rgba(168,85,247,0.12)', border: 'rgba(168,85,247,0.3)' },
  OFC: { color: '#F472B6', bg: 'rgba(244,114,182,0.12)', border: 'rgba(244,114,182,0.3)' },
};

const CONFEDERATIONS: Confederation[] = ['All', 'UEFA', 'CONMEBOL', 'CONCACAF', 'CAF', 'AFC', 'OFC'];
const GROUPS = ['All', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

const CONTENDERS = TEAMS.filter((t) => t.odds >= 8).sort((a, b) => b.odds - a.odds).slice(0, 4);

function ConfederationBadge({ conf }: { conf: Confederation }) {
  if (conf === 'All') return null;
  const c = CONFEDERATION_COLORS[conf];
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold"
      style={{ background: c.bg, color: c.color, border: `1px solid ${c.border}` }}
    >
      {conf}
    </span>
  );
}

function FormDot({ result }: { result: 'W' | 'D' | 'L' }) {
  const styles = {
    W: { bg: 'rgba(0,255,65,0.2)', color: '#00FF41', border: 'rgba(0,255,65,0.4)' },
    D: { bg: 'rgba(255,215,0,0.2)', color: '#FFD700', border: 'rgba(255,215,0,0.4)' },
    L: { bg: 'rgba(255,59,48,0.2)', color: '#FF3B30', border: 'rgba(255,59,48,0.4)' },
  };
  const s = styles[result];
  return (
    <span
      className="w-6 h-6 rounded flex items-center justify-center text-xs font-black"
      style={{ background: s.bg, color: s.color, border: `1px solid ${s.border}` }}
    >
      {result}
    </span>
  );
}

function OddsBar({ odds }: { odds: number }) {
  const max = 15;
  const pct = Math.min((odds / max) * 100, 100);
  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center">
        <span className="text-xs text-muted-foreground">Title Chances</span>
        <span className="text-xs font-bold" style={{ color: pct > 50 ? '#00FF41' : pct > 20 ? '#FFD700' : '#A0A0A0' }}>
          {odds}%
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-white/8 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${pct}%`,
            background: pct > 50 ? 'linear-gradient(90deg,#00FF41,#00cc33)' : pct > 20 ? 'linear-gradient(90deg,#FFD700,#FFA500)' : 'linear-gradient(90deg,#666,#888)',
          }}
        />
      </div>
    </div>
  );
}

function TeamCard({ team, rank }: { team: Team; rank: number }) {
  const confColor = CONFEDERATION_COLORS[team.confederation]?.color ?? '#A0A0A0';
  const isTop4 = team.ranking <= 4;

  return (
    <Link to={`/teams/${team.name.toLowerCase().replace(/\s+/g, '-')}`}>
      <div
        className="relative rounded-xl border overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:border-white/20 group cursor-pointer h-full"
        style={{
          background: 'linear-gradient(135deg, rgba(26,26,26,0.9) 0%, rgba(26,26,26,0.7) 100%)',
          backdropFilter: 'blur(20px)',
          borderColor: isTop4 ? 'rgba(255,215,0,0.2)' : 'rgba(255,255,255,0.08)',
          boxShadow: isTop4 ? '0 0 20px rgba(255,215,0,0.05)' : 'none',
        }}
      >
        {isTop4 && (
          <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
            <div
              className="absolute top-2 right-[-18px] rotate-45 text-[10px] font-black px-6 py-0.5"
              style={{ background: 'rgba(255,215,0,0.85)', color: '#0A0A0A' }}
            >
              TOP
            </div>
          </div>
        )}

        <div className="p-5">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <span className="text-5xl drop-shadow-lg">{team.flag}</span>
                <span
                  className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black border border-black"
                  style={{ background: 'rgba(26,26,26,0.95)', color: '#A0A0A0' }}
                >
                  {rank}
                </span>
              </div>
              <div>
                <h3 className="font-bold text-white text-base leading-tight group-hover:text-primary transition-colors">
                  {team.name}
                </h3>
                <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                  <ConfederationBadge conf={team.confederation} />
                  <span
                    className="px-1.5 py-0.5 rounded text-xs font-bold"
                    style={{ background: 'rgba(255,255,255,0.06)', color: '#A0A0A0' }}
                  >
                    Grp {team.group}
                  </span>
                </div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-white transition-colors shrink-0 mt-1" />
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-4 gap-2 mb-4 py-3 rounded-lg" style={{ background: 'rgba(0,0,0,0.2)' }}>
            {[
              { label: 'W', value: team.w, color: '#00FF41' },
              { label: 'D', value: team.d, color: '#FFD700' },
              { label: 'L', value: team.l, color: '#FF3B30' },
              { label: 'Pts', value: team.pts, color: '#00D9FF' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-lg font-black" style={{ color: s.color }}>{s.value}</p>
                <p className="text-[10px] text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Odds bar */}
          <div className="mb-4">
            <OddsBar odds={team.odds} />
          </div>

          {/* Form */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs text-muted-foreground">Form</span>
            <div className="flex gap-1">
              {team.form.map((r, i) => <FormDot key={i} result={r} />)}
            </div>
          </div>

          {/* Coach & Key Player */}
          <div
            className="grid grid-cols-2 gap-3 pt-3 text-xs"
            style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div>
              <p className="text-muted-foreground mb-0.5">Coach</p>
              <p className="text-white truncate">{team.coach}</p>
            </div>
            <div>
              <p className="text-muted-foreground mb-0.5">Key Player</p>
              <p className="truncate" style={{ color: confColor }}>{team.keyPlayer}</p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

function GroupTable({ group, teams }: { group: string; teams: Team[] }) {
  const sorted = [...teams].sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts;
    const gdA = a.gf - a.ga;
    const gdB = b.gf - b.ga;
    return gdB - gdA;
  });

  return (
    <div
      className="rounded-xl border border-white/8 overflow-hidden"
      style={{ background: 'rgba(26,26,26,0.8)', backdropFilter: 'blur(20px)' }}
    >
      <div
        className="px-5 py-3 flex items-center justify-between"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(0,0,0,0.25)' }}
      >
        <div className="flex items-center gap-2">
          <span
            className="w-7 h-7 rounded-lg flex items-center justify-center text-sm font-black"
            style={{ background: 'rgba(0,255,65,0.15)', color: '#00FF41' }}
          >
            {group}
          </span>
          <span className="text-white font-bold">Group {group}</span>
        </div>
        <div className="text-xs text-muted-foreground hidden sm:flex gap-3">
          <span className="w-5 text-center">P</span>
          <span className="w-5 text-center">W</span>
          <span className="w-5 text-center">D</span>
          <span className="w-5 text-center">L</span>
          <span className="w-6 text-center">GF</span>
          <span className="w-6 text-center">GA</span>
          <span className="w-8 text-center font-bold">Pts</span>
        </div>
      </div>

      <div className="divide-y divide-white/5">
        {sorted.map((team, i) => (
          <Link key={team.name} to={`/teams/${team.name.toLowerCase().replace(/\s+/g, '-')}`}>
            <div className="px-5 py-3 flex items-center gap-3 hover:bg-white/3 transition-colors group">
              <span
                className="text-sm font-bold w-5 text-center shrink-0"
                style={{ color: i < 2 ? '#00FF41' : '#555' }}
              >
                {i + 1}
              </span>
              <span className="text-2xl shrink-0">{team.flag}</span>
              <span className="text-sm text-white flex-1 min-w-0 truncate group-hover:text-primary transition-colors">
                {team.name}
              </span>
              <ConfederationBadge conf={team.confederation} />
              <div className="hidden sm:flex items-center gap-3 text-xs font-mono text-muted-foreground">
                <span className="w-5 text-center">{team.p}</span>
                <span className="w-5 text-center" style={{ color: team.w > 0 ? '#00FF41' : undefined }}>{team.w}</span>
                <span className="w-5 text-center" style={{ color: team.d > 0 ? '#FFD700' : undefined }}>{team.d}</span>
                <span className="w-5 text-center" style={{ color: team.l > 0 ? '#FF3B30' : undefined }}>{team.l}</span>
                <span className="w-6 text-center">{team.gf}</span>
                <span className="w-6 text-center">{team.ga}</span>
                <span className="w-8 text-center font-black" style={{ color: i < 2 ? '#00FF41' : 'white' }}>
                  {team.pts}
                </span>
              </div>
              <div className="flex gap-1 sm:hidden">
                {team.form.map((r, fi) => <FormDot key={fi} result={r} />)}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function Teams() {
  const [view, setView] = useState<ViewMode>('cards');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedConf, setSelectedConf] = useState<Confederation>('All');
  const [selectedGroup, setSelectedGroup] = useState('All');

  const filteredTeams = TEAMS.filter((t) => {
    const confMatch = selectedConf === 'All' || t.confederation === selectedConf;
    const groupMatch = selectedGroup === 'All' || t.group === selectedGroup;
    const searchMatch =
      searchTerm === '' ||
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.keyPlayer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.coach.toLowerCase().includes(searchTerm.toLowerCase());
    return confMatch && groupMatch && searchMatch;
  });

  const groupedTeams = GROUPS.filter((g) => g !== 'All').reduce<Record<string, Team[]>>((acc, g) => {
    acc[g] = TEAMS.filter((t) => t.group === g);
    return acc;
  }, {});

  const rankingsSorted = [...TEAMS].sort((a, b) => a.ranking - b.ranking);

  const confCounts = CONFEDERATIONS.filter((c) => c !== 'All').map((c) => ({
    name: c,
    count: TEAMS.filter((t) => t.confederation === c).length,
    ...CONFEDERATION_COLORS[c],
  }));

  return (
    <div className="min-h-screen pt-20 md:pt-24 pb-24 md:pb-10">
      {/* Hero */}
      <div style={{ background: 'linear-gradient(180deg, rgba(0,217,255,0.04) 0%, transparent 100%)' }}>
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
            The{' '}
            <span
              style={{
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundImage: 'linear-gradient(90deg, #00D9FF, #00FF41)',
                backgroundClip: 'text',
              }}
            >
              32 Nations
            </span>
          </h1>
          <p className="text-muted-foreground text-sm md:text-base mb-8">
            Every qualified team, group standings, and championship contenders
          </p>

          {/* Confederation breakdown */}
          <div className="flex flex-wrap gap-3 mb-8">
            {confCounts.map((c) => (
              <button
                key={c.name}
                onClick={() => { setSelectedConf(c.name as Confederation); setView('cards'); }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 hover:scale-105"
                style={{
                  background: selectedConf === c.name ? c.bg : 'rgba(255,255,255,0.04)',
                  color: selectedConf === c.name ? c.color : '#A0A0A0',
                  border: `1px solid ${selectedConf === c.name ? c.border : 'rgba(255,255,255,0.08)'}`,
                }}
              >
                <Shield className="w-3.5 h-3.5" />
                {c.name}
                <span
                  className="px-1.5 py-0.5 rounded-full text-[10px]"
                  style={{ background: 'rgba(0,0,0,0.3)', color: 'inherit' }}
                >
                  {c.count}
                </span>
              </button>
            ))}
          </div>

          {/* Top Contenders */}
          <div className="mb-2">
            <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
              <Star className="w-4 h-4" style={{ color: '#FFD700' }} />
              Championship Contenders
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {CONTENDERS.map((team, i) => {
                const medals = ['🥇', '🥈', '🥉', '4️⃣'];
                return (
                  <Link key={team.name} to={`/teams/${team.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    <div
                      className="rounded-xl p-4 border transition-all duration-300 hover:scale-105 cursor-pointer text-center"
                      style={{
                        background: 'linear-gradient(135deg, rgba(255,215,0,0.08) 0%, rgba(26,26,26,0.8) 100%)',
                        borderColor: 'rgba(255,215,0,0.2)',
                      }}
                    >
                      <div className="text-3xl mb-1">{team.flag}</div>
                      <p className="text-white font-bold text-sm mb-1">{team.name}</p>
                      <p className="text-xs text-muted-foreground mb-2">{medals[i]} Favourite</p>
                      <p className="text-lg font-black" style={{ color: '#FFD700' }}>{team.odds}%</p>
                      <p className="text-[10px] text-muted-foreground">title odds</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 pb-8">
        {/* View toggle + search */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search team, coach, or player..."
              className="w-full pl-9 pr-4 py-2.5 rounded-lg text-sm text-white placeholder:text-muted-foreground focus:outline-none transition-all"
              style={{ background: 'rgba(26,26,26,0.8)', border: '1px solid rgba(255,255,255,0.1)' }}
            />
          </div>

          {view === 'cards' && (
            <div className="relative">
              <select
                value={selectedGroup}
                onChange={(e) => setSelectedGroup(e.target.value)}
                className="pl-3 pr-8 py-2.5 rounded-lg text-sm text-white appearance-none cursor-pointer focus:outline-none"
                style={{ background: 'rgba(26,26,26,0.8)', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                {GROUPS.map((g) => (
                  <option key={g} value={g} className="bg-[#1A1A1A]">
                    {g === 'All' ? 'All Groups' : `Group ${g}`}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="flex gap-2">
            {(
              [
                { id: 'cards', icon: <LayoutGrid className="w-4 h-4" />, label: 'Cards' },
                { id: 'groups', icon: <List className="w-4 h-4" />, label: 'Groups' },
                { id: 'rankings', icon: <TrendingUp className="w-4 h-4" />, label: 'Rankings' },
              ] as { id: ViewMode; icon: React.ReactNode; label: string }[]
            ).map((v) => (
              <button
                key={v.id}
                onClick={() => setView(v.id)}
                className="flex items-center gap-1.5 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200"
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
          </div>
        </div>

        {/* Result count */}
        {view === 'cards' && (
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs text-muted-foreground">
              {filteredTeams.length} team{filteredTeams.length !== 1 ? 's' : ''}
              {selectedConf !== 'All' && ` · ${selectedConf}`}
              {selectedGroup !== 'All' && ` · Group ${selectedGroup}`}
            </p>
            {(selectedConf !== 'All' || selectedGroup !== 'All' || searchTerm) && (
              <button
                className="text-xs text-primary underline"
                onClick={() => { setSelectedConf('All'); setSelectedGroup('All'); setSearchTerm(''); }}
              >
                Clear filters
              </button>
            )}
          </div>
        )}

        {/* ── CARDS VIEW ── */}
        {view === 'cards' && (
          <>
            {filteredTeams.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredTeams.map((team) => (
                  <TeamCard key={team.name} team={team} rank={team.ranking} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <Users className="w-16 h-16 text-muted-foreground/20 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-white mb-2">No teams found</h3>
                <p className="text-muted-foreground text-sm mb-4">Try adjusting your search or filters.</p>
                <button className="text-sm text-primary underline" onClick={() => { setSelectedConf('All'); setSelectedGroup('All'); setSearchTerm(''); }}>
                  Reset filters
                </button>
              </div>
            )}
          </>
        )}

        {/* ── GROUPS VIEW ── */}
        {view === 'groups' && (
          <div className="grid md:grid-cols-2 gap-5">
            {Object.entries(groupedTeams).map(([g, teams]) => (
              <GroupTable key={g} group={g} teams={teams} />
            ))}
          </div>
        )}

        {/* ── RANKINGS VIEW ── */}
        {view === 'rankings' && (
          <div
            className="rounded-xl border border-white/8 overflow-hidden"
            style={{ background: 'rgba(26,26,26,0.7)', backdropFilter: 'blur(20px)' }}
          >
            <div
              className="px-5 py-3 flex items-center justify-between text-xs text-muted-foreground"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(0,0,0,0.2)' }}
            >
              <span className="font-bold text-white">FIFA World Ranking</span>
              <div className="hidden sm:flex gap-6">
                <span>Confederation</span>
                <span>Group</span>
                <span>Title %</span>
                <span>Form</span>
              </div>
            </div>
            <div className="divide-y divide-white/5">
              {rankingsSorted
                .filter((t) => searchTerm === '' || t.name.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((team) => {
                  const c = CONFEDERATION_COLORS[team.confederation];
                  return (
                    <Link key={team.name} to={`/teams/${team.name.toLowerCase().replace(/\s+/g, '-')}`}>
                      <div className="px-5 py-3.5 flex items-center gap-4 hover:bg-white/3 transition-colors group">
                        <span
                          className="text-sm font-black w-8 text-right shrink-0"
                          style={{ color: team.ranking <= 5 ? '#FFD700' : team.ranking <= 10 ? '#00D9FF' : '#555' }}
                        >
                          #{team.ranking}
                        </span>
                        <span className="text-2xl shrink-0">{team.flag}</span>
                        <span className="text-sm font-bold text-white flex-1 group-hover:text-primary transition-colors">
                          {team.name}
                        </span>
                        <div className="hidden sm:flex items-center gap-6 text-xs">
                          <ConfederationBadge conf={team.confederation} />
                          <span
                            className="w-14 text-center px-2 py-0.5 rounded font-bold"
                            style={{ background: 'rgba(255,255,255,0.05)', color: '#A0A0A0' }}
                          >
                            Group {team.group}
                          </span>
                          <span
                            className="w-14 text-center font-bold"
                            style={{ color: team.odds >= 8 ? '#FFD700' : team.odds >= 3 ? '#00D9FF' : '#555' }}
                          >
                            {team.odds}%
                          </span>
                          <div className="flex gap-1">
                            {team.form.map((r, i) => <FormDot key={i} result={r} />)}
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-white transition-colors shrink-0" />
                      </div>
                    </Link>
                  );
                })}
            </div>
          </div>
        )}

        {/* CTA */}
        <div
          className="mt-10 rounded-2xl p-6 md:p-8 text-center border border-secondary/20"
          style={{
            background: 'linear-gradient(135deg, rgba(0,217,255,0.06) 0%, rgba(0,255,65,0.06) 100%)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <Target className="w-5 h-5" style={{ color: '#00D9FF' }} />
            <span className="text-sm font-bold" style={{ color: '#00D9FF' }}>Who will lift the trophy?</span>
          </div>
          <h3 className="text-xl md:text-2xl font-black text-white mb-2">Predict the Champion</h3>
          <p className="text-muted-foreground text-sm mb-5">
            Submit your tournament winner pick and earn bonus points on the leaderboard.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/predict">
              <GradientButton size="md" glow>
                <span className="flex items-center gap-2">
                  <Trophy className="w-4 h-4" />
                  Pick Your Winner
                </span>
              </GradientButton>
            </Link>
            <Link to="/leaderboard">
              <GradientButton variant="outline" size="md">View Leaderboard</GradientButton>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
