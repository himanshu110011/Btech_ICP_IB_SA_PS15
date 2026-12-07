import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Flame,
  Inbox,
  LogOut,
  Mail,
  RefreshCw,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Badge, Button, Card, Select, SkeletonCard } from '@/components/ui';
import { useAuth } from '@/context/useAuth';
import { useApiResource } from '@/hooks/useApiResource';
import { apiRequest } from '@/lib/api';

const PAGE_SIZE = 10;

const STATUS_OPTIONS = [
  { value: 'NEW', label: 'New', variant: 'ember' },
  { value: 'READ', label: 'Read', variant: 'outline' },
  { value: 'REPLIED', label: 'Replied', variant: 'success' },
  { value: 'ARCHIVED', label: 'Archived', variant: 'default' },
];

const FILTER_OPTIONS = [{ value: 'ALL', label: 'All requests' }, ...STATUS_OPTIONS];

function formatDate(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

export function AdminDashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [logoutError, setLogoutError] = useState('');
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [page, setPage] = useState(1);
  const [updatingId, setUpdatingId] = useState(null);
  const [statusError, setStatusError] = useState('');

  const requestPath = useMemo(() => {
    const query = new URLSearchParams({ page: String(page), limit: String(PAGE_SIZE) });
    if (statusFilter !== 'ALL') query.set('status', statusFilter);
    return `/enquiries?${query.toString()}`;
  }, [page, statusFilter]);

  const { data, error: fetchError, isLoading, retry } = useApiResource(requestPath);
  const enquiries = data?.enquiries || [];
  const pagination = data?.pagination;

  const handleLogout = async () => {
    setLogoutError('');
    setIsLoggingOut(true);
    try {
      await logout();
      navigate('/admin/login', { replace: true });
    } catch (error) {
      setLogoutError(error.message || 'Unable to log out. Please try again.');
    } finally {
      setIsLoggingOut(false);
    }
  };

  const handleFilterChange = (nextStatus) => {
    setStatusFilter(nextStatus);
    setPage(1);
    setStatusError('');
  };

  const handleStatusChange = async (enquiryId, nextStatus) => {
    setStatusError('');
    setUpdatingId(enquiryId);
    try {
      await apiRequest(`/enquiries/${encodeURIComponent(enquiryId)}/status`, {
        method: 'PATCH',
        body: { status: nextStatus },
      });
      retry();
    } catch (error) {
      setStatusError(error.message || 'Unable to update request status.');
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <main className="min-h-screen bg-charcoal px-4 py-8 text-smoke sm:px-8 sm:py-12">
      <div className="mx-auto max-w-5xl space-y-8">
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

        <section className="rounded-md border border-smoke/10 bg-surface p-6 shadow-ember-sm sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-flame">Administrator</p>
              <h1 className="mt-2 font-display text-2xl font-bold text-smoke sm:text-3xl">
                Welcome, {user?.name}.
              </h1>
              <p className="mt-1 text-sm text-ash">{user?.email}</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={retry}
              disabled={isLoading}
              leftIcon={<RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} aria-hidden="true" />}
            >
              Refresh requests
            </Button>
          </div>
          {logoutError && (
            <p role="alert" className="mt-5 rounded-sm border border-status-danger/35 bg-status-danger/10 p-3 text-sm text-status-danger">
              {logoutError}
            </p>
          )}
        </section>

        <section aria-labelledby="enquiries-heading" className="space-y-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 id="enquiries-heading" className="font-display text-2xl font-bold text-smoke">
                Contact requests
              </h2>
              <p className="mt-1 text-sm text-ash">
                {pagination ? `${pagination.total} request${pagination.total === 1 ? '' : 's'} found` : 'Incoming enquiries from the contact form.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter requests by status">
              {FILTER_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={statusFilter === option.value}
                  onClick={() => handleFilterChange(option.value)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:shadow-focus ${
                    statusFilter === option.value
                      ? 'border-ember bg-ember/15 text-flame'
                      : 'border-smoke/15 bg-surface text-stone-light hover:border-ember/45 hover:text-smoke'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {statusError && (
            <p role="alert" className="rounded-sm border border-status-danger/35 bg-status-danger/10 p-3 text-sm text-status-danger">
              {statusError}
            </p>
          )}

          {isLoading ? (
            <div className="space-y-4">
              {[0, 1, 2].map((item) => (
                <SkeletonCard key={item} />
              ))}
            </div>
          ) : fetchError ? (
            <Card className="border-status-danger/30 bg-status-danger/5 text-center">
              <p className="text-sm text-stone-light">Could not load contact requests right now.</p>
              <p className="mt-2 text-xs text-ash">{fetchError.message}</p>
              <Button className="mt-4" variant="outline" size="sm" onClick={retry}>
                Try again
              </Button>
            </Card>
          ) : enquiries.length === 0 ? (
            <Card className="py-12 text-center">
              <Inbox className="mx-auto h-9 w-9 text-stone-muted" aria-hidden="true" />
              <h3 className="mt-4 font-display text-lg font-semibold text-smoke">No requests to display</h3>
              <p className="mt-2 text-sm text-ash">
                {statusFilter === 'ALL'
                  ? 'Submissions from the Contact page will appear here.'
                  : 'No requests match the selected status filter.'}
              </p>
            </Card>
          ) : (
            <div className="space-y-4">
              {enquiries.map((enquiry) => {
                const statusMeta =
                  STATUS_OPTIONS.find((item) => item.value === enquiry.status) || STATUS_OPTIONS[0];
                const submittedAt = formatDate(enquiry.createdAt);
                const isUpdating = updatingId === enquiry._id;

                return (
                  <Card key={enquiry._id} className="space-y-4">
                    <div className="flex flex-col justify-between gap-4 border-b border-smoke/10 pb-4 sm:flex-row sm:items-start">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-display text-lg font-semibold text-smoke">{enquiry.name}</h3>
                          <Badge variant={statusMeta.variant} dot>
                            {statusMeta.label}
                          </Badge>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ash">
                          <a
                            href={`mailto:${enquiry.email}`}
                            className="inline-flex items-center gap-1.5 text-flame hover:underline"
                          >
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            {enquiry.email}
                          </a>
                          {enquiry.company && (
                            <span className="inline-flex items-center gap-1.5 text-stone-light">
                              <Building2 className="h-3.5 w-3.5 text-ash" aria-hidden="true" />
                              {enquiry.company}
                            </span>
                          )}
                          {submittedAt && <span className="text-stone-muted">{submittedAt}</span>}
                        </div>
                      </div>

                      <div className="w-full sm:w-44">
                        <label htmlFor={`status-${enquiry._id}`} className="sr-only">
                          Status for {enquiry.name}
                        </label>
                        <Select
                          id={`status-${enquiry._id}`}
                          value={enquiry.status}
                          disabled={isUpdating}
                          onChange={(event) => handleStatusChange(enquiry._id, event.target.value)}
                          className="py-2 text-xs sm:text-sm"
                        >
                          {STATUS_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </Select>
                      </div>
                    </div>

                    {(enquiry.service || enquiry.budget) && (
                      <div className="flex flex-wrap gap-2">
                        {enquiry.service && <Badge variant="outline">Service: {enquiry.service}</Badge>}
                        {enquiry.budget && <Badge variant="outline">Budget: {enquiry.budget}</Badge>}
                      </div>
                    )}

                    <p className="whitespace-pre-wrap text-sm leading-relaxed text-stone-light">
                      {enquiry.message}
                    </p>
                  </Card>
                );
              })}

              {pagination?.totalPages > 1 && (
                <nav
                  aria-label="Enquiry pages"
                  className="flex items-center justify-between border-t border-smoke/10 pt-5"
                >
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page <= 1}
                    onClick={() => setPage((current) => Math.max(1, current - 1))}
                    leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
                  >
                    Previous
                  </Button>
                  <span className="text-sm text-ash">
                    Page {pagination.page} of {pagination.totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page >= pagination.totalPages}
                    onClick={() => setPage((current) => current + 1)}
                    rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  >
                    Next
                  </Button>
                </nav>
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default AdminDashboardPage;
