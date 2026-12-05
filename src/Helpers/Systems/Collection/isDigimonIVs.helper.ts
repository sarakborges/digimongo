import type { DigimonIVs } from '../../../Types'

export function isDigimonIVs(value: unknown): value is DigimonIVs {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false
  }

  const ivs = value as Record<string, unknown>

  return (['attack', 'defense', 'stamina'] as const).every((attribute) => {
    const attributeValue = ivs[attribute]

    return (
      attributeValue === undefined ||
      (typeof attributeValue === 'number' &&
        Number.isInteger(attributeValue) &&
        attributeValue >= 0 &&
        attributeValue <= 15)
    )
  })
}
