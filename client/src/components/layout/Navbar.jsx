import { useCallback, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Flame, Menu } from 'lucide-react';
import Container from '../ui/Container';
import Button from '../ui/Button';
import MobileMenu from './MobileMenu';

export const PUBLIC_NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Story', to: '/story' },
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
];

/**
 * Sticky responsive public navigation bar.
 * Excludes admin routes; provides accessible desktop and mobile navigation.
 */
export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const menuButtonRef = useRef(null);

  const handleCloseMobile = useCallback(() => {
    setIsMobileOpen(false);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border-subtle bg-charcoal/85 backdrop-blur-md">
        <Container className="flex h-16 items-center justify-between gap-4 sm:h-20">
          {/* Brand Logo */}
          <Link
            to="/"
            className="inline-flex shrink-0 items-center gap-2.5 rounded-sm py-1 font-display text-lg font-bold tracking-tight text-smoke transition-colors duration-fast hover:text-flame sm:text-xl"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-sm bg-ember text-[var(--color-text-on-primary)] shadow-ember-sm">
              <Flame className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              The Angaar <span className="text-ember">Labs</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {PUBLIC_NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  [
                    'relative rounded-sm px-3.5 py-2 text-sm font-medium transition-colors duration-fast',
                    isActive
                      ? 'text-ember'
                      : 'text-ash hover:bg-surface hover:text-smoke',
                  ].join(' ')
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-ember"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <Button
              to="/contact"
              variant="primary"
              size="sm"
              icon={ArrowUpRight}
              iconPosition="right"
              className="hidden lg:inline-flex"
            >
              Start a Project
            </Button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMobileOpen(true)}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-navigation"
              aria-label="Open navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-border bg-surface text-smoke transition-colors duration-fast hover:border-border-accent hover:text-ember lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu
        isOpen={isMobileOpen}
        onClose={handleCloseMobile}
        links={PUBLIC_NAV_LINKS}
        triggerRef={menuButtonRef}
      />
    </>
  );
}
