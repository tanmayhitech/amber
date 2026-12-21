/**
 * RFC 4180 CSV serializer with spreadsheet formula-injection neutralization.
 * Prefixes any string cell starting with =, +, -, @, tab, or CR with a single quote.
 */

const FORMULA_PREFIX = /^[=+\-@\t\r]/;

export function neutralizeCsvFormula(raw: string): string {
  return FORMULA_PREFIX.test(raw) ? `'${raw}` : raw;
}

export function escapeCsvCell(value: string | number | boolean | null | undefined): string {
  if (value === null || value === undefined) return '';
  const asString = typeof value === 'string' ? neutralizeCsvFormula(value) : String(value);
  const needsQuotes = /[",\r\n]/.test(asString);
  const escaped = asString.replace(/"/g, '""');
  return needsQuotes ? `"${escaped}"` : escaped;
}

export function serializeCsvRows(
  headers: readonly string[],
  rows: readonly (readonly (string | number | boolean | null | undefined)[])[],
): string {
  const headerLine = headers.map((h) => escapeCsvCell(h)).join(',');
  const dataLines = rows.map((row) => row.map((cell) => escapeCsvCell(cell)).join(','));
  return [headerLine, ...dataLines].join('\r\n');
}
