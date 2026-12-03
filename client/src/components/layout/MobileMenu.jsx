import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Flame } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '@/lib/constants';
import { cn } from '@/lib/cn';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ANGAAR_EASE } from '@/components/motion/presets';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

/**
 * Responsive mobile navigation drawer with keyboard Escape close and scroll locking.
 */
export function MobileMenu({ isOpen, onClose }) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const panelContent = (
    <div
      id="mobile-navigation"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className="fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col justify-between overflow-y-auto border-t border-smoke/10 bg-charcoal/95 backdrop-blur-xl px-5 py-8 md:hidden"
    >
      <nav aria-label="Primary Mobile" className="flex flex-col gap-2">
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            onClick={onClose}
            className={({ isActive }) =>
              cn(
                'flex items-center justify-between rounded-md px-4 py-3.5 font-display text-xl font-semibold transition-colors duration-fast',
                isActive
                  ? 'bg-ember/15 text-flame border border-ember/35'
                  : 'text-stone-light hover:bg-surface hover:text-smoke border border-transparent'
              )
            }
          >
            <span>{link.label}</span>
            <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden="true" />
          </NavLink>
        ))}
      </nav>

      <div className="mt-8 space-y-5 border-t border-smoke/10 pt-6">
        <Badge variant="ember" dot>
          {SITE_META.availability}
        </Badge>

        <Button
          to="/contact"
          size="lg"
          onClick={onClose}
          rightIcon={<Flame className="h-4 w-4" aria-hidden="true" />}
          className="w-full"
        >
          Start a Project
        </Button>

        <p className="text-xs text-ash text-center">{SITE_META.location}</p>
      </div>
    </div>
  );

  if (prefersReducedMotion) {
    return isOpen ? panelContent : null;
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25, ease: ANGAAR_EASE }}
          className="md:hidden"
        >
          {panelContent}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default MobileMenu;
