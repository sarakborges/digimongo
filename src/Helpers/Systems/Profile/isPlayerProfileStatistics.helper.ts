import type {
  DigimonAttribute,
  PlayerProfileStatistics
} from '../../../Types'

const DIGIMON_ATTRIBUTES: DigimonAttribute[] = [
  'Data',
  'Vaccine',
  'Virus',
  'Free',
  'Variable',
  'Unknown',
  'None'
]

function isStringList(value: unknown): value is string[] {
  return (
    Array.isArray(value) &&
    value.every((entry) => typeof entry === 'string' && entry.trim().length > 0)
  )
}

function isCount(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0
}

export function isPlayerProfileStatistics(
  value: unknown
): value is PlayerProfileStatistics {
  if (!value || typeof value !== 'object') {
    return false
  }

  const statistics = value as Partial<PlayerProfileStatistics>

  return (
    isCount(statistics.totalDigimonsCaught) &&
    isStringList(statistics.speciesCaught) &&
    isStringList(statistics.fieldsCaught) &&
    Array.isArray(statistics.attributesCaught) &&
    statistics.attributesCaught.every((attribute) =>
      DIGIMON_ATTRIBUTES.includes(attribute)
    ) &&
    isCount(statistics.digitamasHatched) &&
    isCount(statistics.digitamasFound)
  )
}
