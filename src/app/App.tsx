import { BrowserRouter, Routes, Route } from 'react-router';
import { Navigation } from './components/Navigation';
import { Landing } from './pages/Landing';
import { Login, Signup } from './pages/Auth';
import { Dashboard } from './pages/Dashboard';
import { Fixtures } from './pages/Fixtures';
import { Teams } from './pages/Teams';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background text-foreground">
        <Navigation />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/fixtures" element={<Fixtures />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/players" element={<div className="pt-24 px-6 text-center text-white">Players Page - Coming Next</div>} />
          <Route path="/leaderboard" element={<div className="pt-24 px-6 text-center text-white">Leaderboard - Coming Next</div>} />
          <Route path="/profile" element={<div className="pt-24 px-6 text-center text-white">Profile - Coming Next</div>} />
          <Route path="/predict" element={<div className="pt-24 px-6 text-center text-white">Predict - Coming Next</div>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}