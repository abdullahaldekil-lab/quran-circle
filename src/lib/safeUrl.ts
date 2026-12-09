const SAFE_PROTOCOLS = new Set(["http:", "https:"]);

/**
 * Validates that a URL uses an explicit http:// or https:// scheme.
 * Returns the normalized href or null if invalid or unsafe (e.g. javascript:, data:, vbscript:).
 */
export function safeHttpUrl(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (!SAFE_PROTOCOLS.has(parsed.protocol)) return null;
    return parsed.href;
  } catch {
    return null;
  }
}

/**
 * Escapes a value for safe CSV export, neutralizing spreadsheet formula prefixes (=, +, -, @, tab, CR).
 */
export function escapeCsvCell(value: unknown): string {
  const raw = value == null
    ? ""
    : typeof value === "object"
    ? JSON.stringify(value)
    : String(value);
  const neutralized = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${neutralized.replace(/"/g, '""')}"`;
}
