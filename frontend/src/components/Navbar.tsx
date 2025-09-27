import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  return (
    <header className="border-b border-white/6 bg-gradient-to-r from-slate-900/60 to-slate-800/40 sticky top-0 z-40 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center text-white font-bold">FS</div>
          <div className="text-white/90 font-semibold">FullstackApp</div>
        </Link>

        <nav className="flex items-center gap-4">
          <Link to="/dashboard" className="hidden sm:inline-block px-3 py-2 rounded-md hover:bg-white/6">Dashboard</Link>

          {user ? (
            <>
              <Link to="/profile" className="px-3 py-2 rounded-md hover:bg-white/6">{user.name || user.email}</Link>
              <button onClick={() => { logout(); nav('/'); }} className="px-3 py-2 rounded-md bg-white/6">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-3 py-2 rounded-md">Login</Link>
              <Link to="/register" className="px-3 py-2 rounded-md border border-white/6">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
