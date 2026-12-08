import type { DigimonAttribute, PlayerProfileStatistics } from '../../../Types'

const DIGIMON_ATTRIBUTES: DigimonAttribute[] = [
  'Data',
  'Vaccine',
  'Virus',
  'Free',
  'Variable',
  'Unknown',
  'None'
]

export function isPlayerProfileStatistics(
  value: unknown
): value is PlayerProfileStatistics {
  if (!value || typeof value !== 'object') {
    return false
  }

  const statistics = value as Partial<PlayerProfileStatistics>

  return (
    Number.isSafeInteger(statistics.totalDigimonsCaught) &&
    Array.isArray(statistics.speciesCaught) &&
    statistics.speciesCaught.every(
      (speciesId) =>
        typeof speciesId === 'string' && speciesId.trim().length > 0
    ) &&
    Array.isArray(statistics.fieldsCaught) &&
    statistics.fieldsCaught.every(
      (field) => typeof field === 'string' && field.trim().length > 0
    ) &&
    Array.isArray(statistics.attributesCaught) &&
    statistics.attributesCaught.every(
      (attribute) =>
        typeof attribute === 'string' &&
        DIGIMON_ATTRIBUTES.includes(attribute as DigimonAttribute)
    ) &&
    Number.isSafeInteger(statistics.digitamasHatched) &&
    Number.isSafeInteger(statistics.digitamasFound) &&
    (statistics.digimonsComposed === undefined ||
      Number.isSafeInteger(statistics.digimonsComposed)) &&
    (statistics.totalDigimonsCaught ?? -1) >= 0 &&
    (statistics.digitamasHatched ?? -1) >= 0 &&
    (statistics.digitamasFound ?? -1) >= 0 &&
    (statistics.digimonsComposed ?? 0) >= 0
  )
}
