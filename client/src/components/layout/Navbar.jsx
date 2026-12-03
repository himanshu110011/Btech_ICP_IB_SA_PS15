import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/lib/constants';
import { cn } from '@/lib/cn';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { BrandLogo } from './BrandLogo';
import { MobileMenu } from './MobileMenu';

/**
 * Sticky global navigation bar with active link states and mobile drawer trigger.
 */
export function Navbar() {
  const [openPathname, setOpenPathname] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  const isMobileOpen = openPathname === pathname;

  const closeMobileMenu = () => setOpenPathname(null);
  const toggleMobileMenu = () =>
    setOpenPathname((prev) => (prev === pathname ? null : pathname));

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-sm focus:bg-ember focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-smoke focus:shadow-ember-md"
      >
        Skip to main content
      </a>

      <header
        className={cn(
          'sticky top-0 z-40 w-full transition-all duration-base ease-angaar',
          isScrolled
            ? 'border-b border-smoke/12 bg-charcoal/85 backdrop-blur-lg shadow-card'
            : 'border-b border-smoke/5 bg-charcoal/60 backdrop-blur-md'
        )}
      >
        <Container className="flex h-16 sm:h-[72px] items-center justify-between gap-4">
          <BrandLogo />

          <nav aria-label="Primary" className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative px-3.5 py-2 rounded-sm text-sm font-medium transition-colors duration-fast',
                    'focus-visible:outline-none focus-visible:shadow-focus',
                    isActive
                      ? 'text-smoke bg-surface-elevated border border-ember/35'
                      : 'text-ash hover:text-smoke hover:bg-smoke/5 border border-transparent'
                  )
                }
              >
                {({ isActive }) => (
                  <span className="inline-flex items-center gap-1.5">
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
                    )}
                    <span>{link.label}</span>
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              to="/contact"
              size="sm"
              rightIcon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
              className="hidden sm:inline-flex"
            >
              Start a Project
            </Button>

            <button
              type="button"
              onClick={toggleMobileMenu}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-navigation"
              aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-sm border border-smoke/15 bg-surface text-smoke hover:border-ember/45 hover:bg-surface-elevated transition-colors duration-fast focus-visible:outline-none focus-visible:shadow-focus"
            >
              {isMobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu isOpen={isMobileOpen} onClose={closeMobileMenu} />
    </>
  );
}

export default Navbar;
