export function normalizePlayerCountRecord(
  values: Record<string, number>,
  label: string
): Record<string, number> {
  return Object.fromEntries(
    Object.entries(values).map(([key, count]) => {
      if (!key.trim() || !Number.isSafeInteger(count) || count < 0) {
        throw new Error(`${label} must contain non-negative integer counts.`)
      }

      return [key, count]
    })
  )
}
