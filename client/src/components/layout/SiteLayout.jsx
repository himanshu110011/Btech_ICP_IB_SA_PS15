import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollProgress } from './ScrollProgress';

/**
 * Shared public site shell wrapping Navbar, active route content, and Footer.
 */
export function SiteLayout({ children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-charcoal text-smoke selection:bg-ember/30 selection:text-smoke">
      <ScrollProgress />
      <Navbar />
      <main id="main-content" className="flex-1 flex flex-col">
        {children || <Outlet />}
      </main>
      <Footer />
    </div>
  );
}

export default SiteLayout;
