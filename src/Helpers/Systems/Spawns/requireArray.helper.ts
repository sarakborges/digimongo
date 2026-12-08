export function requireArray(value: unknown, label: string): unknown[] {
  if (!Array.isArray(value)) {
    throw new Error(`Invalid spawn data: ${label} must be an array.`)
  }

  return value
}
