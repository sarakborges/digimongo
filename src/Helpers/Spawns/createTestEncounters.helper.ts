import type { Coordinates, DigimonEncounter } from '../../Types'
import { TEST_TOKEN_COUNT, SPAWN_RADIUS_METERS } from '../../Constants/Game.constants'
import { TEST_DIGIMON_SPAWN_POOL } from '../../Constants/Spawns.constants'
import { DIGIMON_SPECIES } from '../../Constants/Digimon.constants'
import { EARTH_RADIUS_METERS } from '../../Constants/Geo.constants'
import { createRandomDigimonStats, getRandomDigimonAttacks } from '../Digimon'
import { resolveSpawnSpecies } from './resolveSpawnSpecies.helper'

export function createTestEncounters(
  center: Coordinates,
  generation = 0
): DigimonEncounter[] {
  const latitude = (center.latitude * Math.PI) / 180
  const longitude = (center.longitude * Math.PI) / 180

  return Array.from({ length: TEST_TOKEN_COUNT }, (_, index) => {
    const speciesId = resolveSpawnSpecies(TEST_DIGIMON_SPAWN_POOL)
    const species = speciesId ? DIGIMON_SPECIES[speciesId] : undefined

    if (!species) {
      return null
    }

    const distanceMeters = Math.sqrt(Math.random()) * SPAWN_RADIUS_METERS
    const angularDistance = distanceMeters / EARTH_RADIUS_METERS
    const bearing = Math.random() * Math.PI * 2
    const targetLatitude = Math.asin(
      Math.sin(latitude) * Math.cos(angularDistance) +
        Math.cos(latitude) * Math.sin(angularDistance) * Math.cos(bearing)
    )
    const targetLongitude =
      longitude +
      Math.atan2(
        Math.sin(bearing) * Math.sin(angularDistance) * Math.cos(latitude),
        Math.cos(angularDistance) -
          Math.sin(latitude) * Math.sin(targetLatitude)
      )
    const { level, ivs } = createRandomDigimonStats()
    const { fastAttack, chargedAttack } = getRandomDigimonAttacks(
      species.attacks
    )

    return {
      id: `digimon-encounter-${generation}-${index + 1}`,
      speciesId: species.id,
      name: species.name,
      level,
      ivs,
      fastAttack,
      chargedAttack,
      latitude: (targetLatitude * 180) / Math.PI,
      longitude: (targetLongitude * 180) / Math.PI
    }
  }).filter((encounter): encounter is DigimonEncounter => encounter !== null)
}
