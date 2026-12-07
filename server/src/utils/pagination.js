import { HttpError } from '../lib/http-error.js';

/**
 * Parses a positive integer query parameter with optional default and upper bound.
 */
export function parsePositiveInteger(value, name, defaultValue, maximum = Number.MAX_SAFE_INTEGER) {
  if (value === undefined) return defaultValue;
  if (!/^[1-9]\d*$/.test(String(value))) {
    throw new HttpError(400, `${name} must be a positive integer.`);
  }

  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed > maximum) {
    throw new HttpError(400, `${name} must be no greater than ${maximum}.`);
  }

  return parsed;
}
