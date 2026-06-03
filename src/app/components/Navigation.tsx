import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X, Trophy, Home, Calendar, Users, User as UserIcon, BarChart3, Shield, Zap } from 'lucide-react';

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/dashboard', label: 'Dashboard', icon: BarChart3 },
    { to: '/fixtures', label: 'Fixtures', icon: Calendar },
    { to: '/teams', label: 'Teams', icon: Shield },
    { to: '/players', label: 'Players', icon: Users },
    { to: '/leaderboard', label: 'Leaderboard', icon: Trophy },
    { to: '/profile', label: 'Profile', icon: UserIcon },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:block fixed top-0 left-0 right-0 z-50 border-b border-white/10" style={{ background: 'rgba(10, 10, 10, 0.8)', backdropFilter: 'blur(20px)' }}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <Trophy className="w-8 h-8 text-primary" />
                <div className="absolute inset-0 bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div>
                <div className="font-bold text-xl text-white">FIFA WC 2026</div>
                <div className="text-xs text-muted-foreground">Prediction Platform</div>
              </div>
            </Link>

            {/* Navigation Links */}
            <div className="flex items-center gap-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const active = isActive(link.to);
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`relative px-4 py-2 rounded-lg transition-all flex items-center gap-2 group ${
                      active
                        ? 'text-primary'
                        : 'text-muted-foreground hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="font-medium">{link.label}</span>
                    {active && (
                      <>
                        <div className="absolute inset-0 bg-primary/10 rounded-lg" />
                        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                      </>
                    )}
                  </Link>
                );
              })}
            </div>

            {/* CTA Button */}
            <Link
              to="/predict"
              className="relative px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-semibold hover:scale-105 transition-transform overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Predict Now
              </span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed top-0 left-0 right-0 z-50 border-b border-white/10" style={{ background: 'rgba(10, 10, 10, 0.95)', backdropFilter: 'blur(20px)' }}>
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <Trophy className="w-6 h-6 text-primary" />
              <span className="font-bold text-white">FIFA WC 2026</span>
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="absolute top-full left-0 right-0 bg-[#0A0A0A] border-b border-white/10 py-2">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const active = isActive(link.to);
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 ${
                      active ? 'text-primary bg-primary/10' : 'text-muted-foreground'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{link.label}</span>
                  </Link>
                );
              })}
              <Link
                to="/predict"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 mx-4 my-2 bg-primary text-primary-foreground rounded-lg font-semibold justify-center"
              >
                <Zap className="w-5 h-5" />
                Predict Now
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-white/10" style={{ background: 'rgba(10, 10, 10, 0.95)', backdropFilter: 'blur(20px)' }}>
        <div className="flex items-center justify-around px-2 py-3">
          {[
            { to: '/', icon: Home, label: 'Home' },
            { to: '/fixtures', icon: Calendar, label: 'Fixtures' },
            { to: '/predict', icon: Zap, label: 'Predict', highlight: true },
            { to: '/leaderboard', icon: Trophy, label: 'Ranks' },
            { to: '/profile', icon: UserIcon, label: 'Profile' },
          ].map((link) => {
            const Icon = link.icon;
            const active = isActive(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all ${
                  link.highlight
                    ? 'text-primary scale-110'
                    : active
                    ? 'text-primary'
                    : 'text-muted-foreground'
                }`}
              >
                <Icon className={`${link.highlight ? 'w-6 h-6' : 'w-5 h-5'}`} />
                <span className="text-xs font-medium">{link.label}</span>
                {active && !link.highlight && (
                  <div className="absolute -top-1 w-1 h-1 bg-primary rounded-full" />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
