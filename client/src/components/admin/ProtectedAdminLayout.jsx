import { LoaderCircle } from 'lucide-react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/useAuth';

export function ProtectedAdminLayout() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <main role="status" aria-label="Checking your session" className="flex min-h-screen items-center justify-center bg-charcoal">
        <LoaderCircle className="h-7 w-7 animate-spin text-flame" aria-hidden="true" />
        <span className="sr-only">Checking your session…</span>
      </main>
    );
  }

  if (!user || user.role !== 'ADMIN') {
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}

export default ProtectedAdminLayout;
