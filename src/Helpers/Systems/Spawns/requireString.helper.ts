export function requireString(value: unknown, label: string): string {
  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`Invalid spawn data: ${label} must be a non-empty string.`)
  }

  return value
}
