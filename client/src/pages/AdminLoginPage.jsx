import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { ArrowRight, Flame, LoaderCircle, LockKeyhole } from 'lucide-react';
import { Button, Field, Input } from '@/components/ui';
import { useAuth } from '@/context/useAuth';
import { ApiError } from '@/lib/api';

const credentialsSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.').max(254, 'Email is too long.'),
  password: z.string().min(1, 'Password is required.').max(128, 'Password is too long.'),
});

function AdminSpinner({ label = 'Checking your session…' }) {
  return (
    <div role="status" aria-label={label} className="flex min-h-screen items-center justify-center bg-charcoal text-ash">
      <LoaderCircle className="h-6 w-6 animate-spin text-flame" aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </div>
  );
}

export function AdminLoginPage() {
  const { user, loading, authError, login } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ email: '', password: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (loading) return <AdminSpinner />;
  if (user) return <Navigate to="/admin" replace />;

  const updateValue = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: undefined }));
    setServerError(null);
  };

  const submit = async (event) => {
    event.preventDefault();
    setServerError(null);
    const parsed = credentialsSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors = {};
      parsed.error.issues.forEach((issue) => {
        nextErrors[issue.path[0]] = issue.message;
      });
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);
    try {
      await login(parsed.data);
      navigate('/admin', { replace: true });
    } catch (error) {
      if (error instanceof ApiError && error.code === 'VALIDATION_ERROR') {
        const nextErrors = {};
        error.details.forEach((detail) => {
          if (detail.path === 'email' || detail.path === 'password') {
            nextErrors[detail.path] = detail.message;
          }
        });
        if (Object.keys(nextErrors).length > 0) setFieldErrors(nextErrors);
        else setServerError(error.message);
      } else {
        setServerError(error.message || 'Unable to sign in. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-charcoal px-4 py-12 text-smoke">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-ember-radial opacity-80" />
      <section className="relative w-full max-w-md rounded-md border border-smoke/10 bg-surface/95 p-6 shadow-ember-lg backdrop-blur sm:p-9">
        <div className="mb-8 flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-sm border border-ember/35 bg-ember/10 text-flame">
            <Flame className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-[0.16em] text-smoke">Angaar Labs</p>
            <p className="mt-1 text-xs text-ash">Studio administration</p>
          </div>
        </div>

        <div className="mb-7 space-y-2">
          <h1 className="font-display text-3xl font-bold text-smoke">Welcome back.</h1>
          <p className="text-sm leading-relaxed text-ash">Sign in with your administrator credentials.</p>
        </div>

        {(serverError || authError) && (
          <p role="alert" className="mb-5 rounded-sm border border-status-danger/35 bg-status-danger/10 p-3 text-sm text-status-danger">
            {serverError || authError.message}
          </p>
        )}

        <form onSubmit={submit} noValidate className="space-y-5">
          <Field label="Email address" required error={fieldErrors.email}>
            {(fieldProps) => (
              <Input
                {...fieldProps}
                name="email"
                type="email"
                autoComplete="username"
                autoCapitalize="none"
                spellCheck="false"
                value={values.email}
                onChange={updateValue}
                disabled={isSubmitting}
                className="focus:border-flame focus:ring-2 focus:ring-gold"
              />
            )}
          </Field>
          <Field label="Password" required error={fieldErrors.password}>
            {(fieldProps) => (
              <Input
                {...fieldProps}
                name="password"
                type="password"
                autoComplete="current-password"
                value={values.password}
                onChange={updateValue}
                disabled={isSubmitting}
                className="focus:border-flame focus:ring-2 focus:ring-gold"
              />
            )}
          </Field>
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="mt-2 w-full focus-visible:ring-2 focus-visible:ring-gold focus-visible:shadow-none"
            leftIcon={isSubmitting ? <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> : <LockKeyhole className="h-4 w-4" aria-hidden="true" />}
            rightIcon={!isSubmitting && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
          >
            {isSubmitting ? 'Signing in…' : 'Sign in'}
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-stone-muted">
          Authorized administrators only.
        </p>
      </section>
    </main>
  );
}

export default AdminLoginPage;
