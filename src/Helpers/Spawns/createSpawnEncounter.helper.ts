import type { DigimonEncounter, SpawnInstance } from '../../Types'
import { DIGIMON_SPECIES } from '../../Constants/Digimon.constants'
import { createRandomDigimonStats, getRandomDigimonAttacks } from '../Digimon'

export function createSpawnEncounter(
  instance: SpawnInstance
): DigimonEncounter | null {
  const species = DIGIMON_SPECIES[instance.speciesId]

  if (!species) {
    return null
  }

  const { level, ivs } = createRandomDigimonStats()
  const { fastAttack, chargedAttack } = getRandomDigimonAttacks(
    species.attacks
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
