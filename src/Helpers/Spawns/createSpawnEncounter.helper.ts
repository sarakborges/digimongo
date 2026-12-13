import type { DigimonEncounter, SpawnInstance } from '../../Types'

import { DIGIMON_SPECIES } from '../../Constants/Digimon.constants'

export function createSpawnEncounter(
  instance: SpawnInstance
): DigimonEncounter | null {
  const species = DIGIMON_SPECIES[instance.speciesId]
  const encounter = instance.encounter

  if (!species || !encounter) {
    return null
  }

  return {
    id: instance.id,
    speciesId: species.id,
    name: species.name,
    level: encounter.level,
    ivs: encounter.ivs,
    fastAttack: encounter.fastAttack,
    chargedAttack: encounter.chargedAttack,
    latitude: instance.latitude,
    longitude: instance.longitude
  }
}
