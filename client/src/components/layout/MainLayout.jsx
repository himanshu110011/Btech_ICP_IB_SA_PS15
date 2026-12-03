import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

/**
 * Global public shell wrapping pages with skip link, Navbar, main landmark, and Footer.
 */
export default function MainLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-charcoal text-smoke">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-ember focus:px-4 focus:py-2 focus:font-display focus:text-sm focus:font-semibold focus:text-[var(--color-text-on-primary)]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        {children || <Outlet />}
      </main>

      <Footer />
    </div>
  );
}
