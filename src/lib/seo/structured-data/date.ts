/**
 * Turns a schema.org date into a full date-time with a timezone, as Google's Rich Results Test expects:
 * "2026-12-10" becomes "2026-12-10T00:00:00.000Z"; a value that already has a time part is returned unchanged.
 */
export function toSchemaDateTime(value: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00.000Z` : value;
}
