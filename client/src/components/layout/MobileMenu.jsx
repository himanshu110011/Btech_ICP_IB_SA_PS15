import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import Button from '../ui/Button';
import { EMBER_EASE } from '../motion/motionVariants';

/**
 * Accessible full-screen mobile navigation overlay.
 * Handles Escape key, body-scroll lock, focus management, and close-on-navigation.
 */
export default function MobileMenu({ isOpen, onClose, links, triggerRef }) {
  const closeButtonRef = useRef(null);
  const menuRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus into the dialog when opened
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;

      const menu = menuRef.current;
      if (!menu) return;

      const focusableElements = menu.querySelectorAll(
        'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!firstElement) {
        event.preventDefault();
        return;
      }

      if (!menu.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? lastElement : firstElement).focus();
      } else if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerRef?.current?.focus();
    };
  }, [isOpen, onClose, triggerRef]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={menuRef}
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: EMBER_EASE }}
          className="fixed inset-0 z-50 flex flex-col bg-charcoal/95 backdrop-blur-md lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-border-subtle px-4 py-4 sm:px-6">
            <span className="font-display text-lg font-bold tracking-tight text-smoke">
              The Angaar <span className="text-ember">Labs</span>
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-border bg-surface text-smoke transition-colors duration-fast hover:border-border-accent hover:text-ember"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile primary" className="flex flex-1 flex-col justify-between overflow-y-auto px-4 py-8 sm:px-6">
            <ul className="flex flex-col gap-2">
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    onClick={onClose}
                    className={({ isActive }) =>
                      [
                        'flex min-h-[48px] items-center justify-between rounded-sm px-4 py-3 font-display text-xl font-semibold transition-colors duration-fast',
                        isActive
                          ? 'bg-ember/15 text-ember border border-border-accent'
                          : 'text-smoke hover:bg-surface hover:text-flame',
                      ].join(' ')
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{link.label}</span>
                        {isActive && (
                          <span className="h-2 w-2 rounded-full bg-ember" aria-hidden="true" />
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-border-subtle pt-6">
              <Button
                to="/contact"
                variant="primary"
                size="lg"
                fullWidth
                icon={ArrowUpRight}
                iconPosition="right"
                onClick={onClose}
              >
                Start a Project
              </Button>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
