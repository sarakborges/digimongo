import type { DigimonEncounter, SpawnInstance } from '../../Types'
import { createRandomDigimonStats, getRandomDigimonAttacks } from '../Digimon'

import { DIGIMON_SPECIES } from '../../Constants/Digimon.constants'

export function createSpawnEncounter(
  instance: SpawnInstance
): DigimonEncounter | null {
  const species = DIGIMON_SPECIES[instance.speciesId]

  if (!species) {
    return null
  }

  const { level, ivs } = createRandomDigimonStats()
  const { fastAttack, chargedAttack } = getRandomDigimonAttacks(
    species.attackIds
  )

  return {
    id: instance.id,
    speciesId: species.id,
    name: species.name,
    level,
    ivs,
    fastAttack,
    chargedAttack,
    latitude: instance.latitude,
    longitude: instance.longitude
  }
}
