import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merges Tailwind utility classes safely without specificity collisions.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
