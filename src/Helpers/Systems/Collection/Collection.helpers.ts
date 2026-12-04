import type { CapturedDigimon } from '../../../Types'

export const PLAYER_COLLECTION_STORAGE_KEY = 'digimongo_collection'

function isCapturedDigimon(value: unknown): value is CapturedDigimon {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  if (
    !('id' in value) ||
    !('speciesId' in value) ||
    !('name' in value) ||
    !('cp' in value) ||
    !('capturedAt' in value)
  ) {
    return false
  }

  return (
    typeof value.id === 'string' &&
    typeof value.speciesId === 'string' &&
    typeof value.name === 'string' &&
    typeof value.cp === 'number' &&
    Number.isFinite(value.cp) &&
    typeof value.capturedAt === 'number' &&
    Number.isFinite(value.capturedAt)
  )
}

export function readPlayerCollection(): CapturedDigimon[] {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const storedCollection = window.localStorage.getItem(
      PLAYER_COLLECTION_STORAGE_KEY
    )

    if (!storedCollection) {
      return []
    }

    const parsedCollection: unknown = JSON.parse(storedCollection)

    if (!Array.isArray(parsedCollection)) {
      return []
    }

    return parsedCollection.filter(isCapturedDigimon)
  } catch {
    return []
  }
}

export function writePlayerCollection(
  collection: CapturedDigimon[]
): boolean {
  if (typeof window === 'undefined') {
    return false
  }

  try {
    window.localStorage.setItem(
      PLAYER_COLLECTION_STORAGE_KEY,
      JSON.stringify(collection)
    )

    return true
  } catch {
    return false
  }
}
