import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';

/**
 * Angaar Labs SVG ember mark and display wordmark.
 */
export function BrandLogo({ to = '/', className, showTagline = false }) {
  return (
    <Link
      to={to}
      className={cn(
        'group inline-flex items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:shadow-focus',
        className
      )}
      aria-label="The Angaar Labs Home"
    >
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-ember/35 bg-surface shadow-ember-sm transition-transform duration-base ease-angaar group-hover:scale-105 group-hover:border-flame/60">
        <svg viewBox="0 0 36 36" fill="none" className="h-6 w-6" aria-hidden="true">
          <path
            d="M18 4C20.5 10.5 26.5 13.8 26.5 21.5C26.5 27.1 22.7 31.5 18 31.5C13.3 31.5 9.5 27.1 9.5 21.5C9.5 17.5 11.4 14.3 13.8 11.8C14.2 14.5 15.7 15.8 16.8 16.3C16.1 13 16.7 8.3 18 4Z"
            fill="url(#angaar-logo-flame)"
          />
          <path
            d="M18 16.5C19.6 19.2 21.2 21.1 21.2 23.9C21.2 26.2 19.8 28.1 18 28.1C16.2 28.1 14.8 26.2 14.8 23.9C14.8 21.6 16.4 19.5 18 16.5Z"
            fill="#FACC15"
          />
          <defs>
            <linearGradient
              id="angaar-logo-flame"
              x1="18"
              y1="4"
              x2="18"
              y2="31.5"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FF8A1E" />
              <stop offset="1" stopColor="#F2660A" />
            </linearGradient>
          </defs>
        </svg>
      </span>

      <span className="flex flex-col">
        <span className="font-display text-base sm:text-lg font-bold tracking-tight text-smoke leading-none">
          ANGAAR <span className="text-ember">LABS</span>
        </span>
        {showTagline && (
          <span className="mt-1 text-[11px] uppercase tracking-[0.18em] text-ash leading-none">
            Digital Product Studio
          </span>
        )}
      </span>
    </Link>
  );
}

export default BrandLogo;
