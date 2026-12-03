import { useState } from 'react';
import { Flame, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui';
import { useAuth } from '@/context/useAuth';

export function AdminDashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setError('');
    setIsLoggingOut(true);
    try {
      await logout();
      navigate('/admin/login', { replace: true });
    } catch (logoutError) {
      setError(logoutError.message || 'Unable to log out. Please try again.');
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <main className="min-h-screen bg-charcoal px-4 py-8 text-smoke sm:px-8 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <header className="flex flex-col justify-between gap-5 border-b border-smoke/10 pb-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-sm border border-ember/35 bg-ember/10 text-flame">
              <Flame className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-sm font-bold uppercase tracking-[0.14em]">Angaar Labs</p>
              <p className="text-xs text-ash">Admin dashboard</p>
            </div>
          </div>
          <Button
            variant="secondary"
            onClick={handleLogout}
            disabled={isLoggingOut}
            isLoading={isLoggingOut}
            leftIcon={<LogOut className="h-4 w-4" aria-hidden="true" />}
          >
            Logout
          </Button>
        </header>

        <section className="mt-10 rounded-md border border-smoke/10 bg-surface p-6 shadow-ember-sm sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-flame">Administrator</p>
          <h1 className="mt-3 font-display text-3xl font-bold text-smoke sm:text-4xl">
            Welcome, {user?.name}.
          </h1>
          <p className="mt-3 text-sm text-ash">{user?.email}</p>
          <p className="mt-8 border-t border-smoke/10 pt-5 text-sm leading-relaxed text-stone-light">
            Admin authentication is ready. Project and enquiry management are not part of this auth-only task.
          </p>
          {error && (
            <p role="alert" className="mt-5 rounded-sm border border-status-danger/35 bg-status-danger/10 p-3 text-sm text-status-danger">
              {error}
            </p>
          )}
        </section>
      </div>
    </main>
  );
}

export default AdminDashboardPage;
