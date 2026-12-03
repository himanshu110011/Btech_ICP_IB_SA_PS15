import { Link } from 'react-router-dom';
import { ArrowUp, Flame } from 'lucide-react';
import Container from '../ui/Container';
import { PUBLIC_NAV_LINKS } from './Navbar';

/**
 * Reusable site footer with studio branding, public navigation,
 * verified-only contact placeholder notice, and back-to-top action.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="border-t border-border-subtle bg-surface-subtle">
      <Container className="py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Studio Brand & Description */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <Link
              to="/"
              className="inline-flex w-fit items-center gap-2.5 rounded-sm font-display text-lg font-bold tracking-tight text-smoke transition-colors duration-fast hover:text-flame"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-ember text-[var(--color-text-on-primary)] shadow-ember-sm">
                <Flame className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                The Angaar <span className="text-ember">Labs</span>
              </span>
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-ash sm:text-base">
              A digital product and web-development studio crafting bold, high-energy web
              experiences, custom platforms, and scalable digital systems.
            </p>
          </div>

          {/* Public Navigation Links */}
          <div className="flex flex-col gap-3 lg:col-span-3">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-smoke">
              Navigation
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-1">
              {PUBLIC_NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex py-1 text-sm text-ash transition-colors duration-fast hover:text-ember"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Contact / Socials (Verified Placeholder Notice) */}
          <div className="flex flex-col gap-3 lg:col-span-4">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-smoke">
              Connect
            </h2>
            <p className="text-sm leading-relaxed text-ash">
              Have a project in mind? Reach out through our{' '}
              <Link to="/contact" className="font-medium text-ember underline-offset-4 hover:underline">
                contact page
              </Link>
              .
            </p>
            <p className="rounded-sm border border-border-subtle bg-surface px-3 py-2 text-xs text-ash">
              Studio email, location, and official social links pending confirmation.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border-subtle pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-ash sm:text-sm">
            &copy; {currentYear} The Angaar Labs. All rights reserved.
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-border bg-surface px-3.5 py-2 text-xs font-medium text-smoke transition-colors duration-fast hover:border-border-accent hover:text-ember sm:text-sm"
          >
            <span>Back to top</span>
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </Container>
    </footer>
  );
}
