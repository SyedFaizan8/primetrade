import { Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from './components/PublicRoute';
import Navbar from './components/Navbar';
import { useAuth } from './hooks/useAuth';

export default function App() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 text-white">
      <Navbar />
      <main className="max-w-6xl mx-auto p-6">
        <Routes>
          <Route
            path="/"
            element={
              user ? (
                // Logged-in hero
                <div className="hero p-12 rounded-2xl bg-glass border border-white/6">
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="flex-1">
                      <h1 className="text-4xl font-extrabold mb-2">Welcome back, {user.name || user.email}</h1>
                      <p className="text-slate-300 mb-4">Jump straight to your dashboard to manage posts and profile.</p>
                      <div className="flex gap-3">
                        <Link to="/dashboard" className="btn btn-primary">Go to Dashboard</Link>
                        <Link to="/profile" className="btn btn-ghost">View Profile</Link>
                      </div>
                    </div>
                    <div className="w-56 h-56 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center text-black font-bold text-2xl shadow-lg">
                      <div className="transform -rotate-12">FS</div>
                    </div>
                  </div>
                </div>
              ) : (
                // Public home
                <div className="hero p-12 rounded-2xl bg-glass border border-white/6">
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="flex-1">
                      <h1 className="text-4xl font-extrabold mb-2">Beautiful Fullstack App</h1>
                      <p className="text-slate-300 mb-4">React + Tailwind + Express + Prisma — sign in to get started.</p>
                      <div className="flex gap-3">
                        <Link to="/login" className="btn btn-primary">Login</Link>
                        <Link to="/register" className="btn btn-ghost">Create account</Link>
                      </div>
                    </div>
                    <div className="w-56 h-56 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center text-black font-bold text-2xl shadow-lg">
                      <div className="transform -rotate-12">FS</div>
                    </div>
                  </div>
                </div>
              )
            }
          />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />

          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        </Routes>
      </main>
    </div>
  );
}
