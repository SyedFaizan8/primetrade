import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function PublicRoute({ children }: { children: React.ReactNode }) {
    const { user, loading } = useAuth();

    if (loading) return <div className="p-6 text-center">Loading...</div>;
    // If user is logged in, redirect to dashboard
    if (user) return <Navigate to="/dashboard" replace />;

    return children;
}
