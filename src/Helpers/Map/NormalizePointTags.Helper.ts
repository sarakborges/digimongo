export function normalizePointTags(value: unknown): Record<string, string> {
  if (typeof value === 'string') {
    try {
      return normalizePointTags(JSON.parse(value))
    } catch {
      return {}
    }
  }

  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return {}
  }

  return Object.fromEntries(
    Object.entries(value).filter(
      (entry): entry is [string, string] => typeof entry[1] === 'string'
    )
  )
}
