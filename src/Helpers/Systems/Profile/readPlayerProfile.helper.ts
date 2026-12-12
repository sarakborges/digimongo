import type { DigimonAttribute, PlayerProfile } from '../../../Types'
import { getPlayerCloudState } from '../PlayerCloud/playerCloudStore.helper'
import { createEmptyPlayerProfileStatistics } from './createEmptyPlayerProfileStatistics.helper'
import { isDigimonCollectionSort } from './isDigimonCollectionSort.helper'
import { isPlayerProfile } from './isPlayerProfile.helper'

import { DIGIMON_SPECIES } from '../../../Constants/Digimon.constants'
import { PLAYER_PROFILE_STORAGE_KEY } from '../../../Constants/Profile.constants'

export function readPlayerProfile(): PlayerProfile | null {
  const cloudState = getPlayerCloudState()

  if (!cloudState && typeof window === 'undefined') {
    return null
  }

  try {
    const storedProfile = cloudState
      ? null
      : window.localStorage.getItem(PLAYER_PROFILE_STORAGE_KEY)

    if (!cloudState && !storedProfile) {
      return null
    }

    const parsedProfile: unknown = cloudState
      ? cloudState.profile
      : JSON.parse(storedProfile as string)

    if (!isPlayerProfile(parsedProfile)) {
      return null
    }

    const storedStatistics = parsedProfile.statistics
    const defaultStatistics = createEmptyPlayerProfileStatistics()
    const fieldCaptureCounts =
      storedStatistics?.fieldCaptureCounts ??
      Object.fromEntries(
        (storedStatistics?.fieldsCaught ?? []).map((field) => [field, 1])
      )
    const attributeCaptureCounts = {
      ...(storedStatistics?.attributeCaptureCounts ??
        Object.fromEntries(
          (storedStatistics?.attributesCaught ?? []).map((attribute) => [
            attribute,
            1
          ])
        ))
    }
    const capturedSpeciesWithoutAttribute = (
      storedStatistics?.speciesCaught ?? []
    ).some((speciesId) => DIGIMON_SPECIES[speciesId]?.attribute === 'None')
    const storedAttributesCaught: DigimonAttribute[] =
      storedStatistics?.attributesCaught ?? []
    const attributesCaught: DigimonAttribute[] = capturedSpeciesWithoutAttribute
      ? [...new Set<DigimonAttribute>([...storedAttributesCaught, 'None'])]
      : storedAttributesCaught

    if (capturedSpeciesWithoutAttribute) {
      attributeCaptureCounts.None = Math.max(
        1,
        attributeCaptureCounts.None ?? 0
      )
    }

    return {
      name: parsedProfile.name.trim(),
      experience: parsedProfile.experience ?? 0,
      digitalEnergy: parsedProfile.digitalEnergy ?? 0,
      speciesCodes: parsedProfile.speciesCodes ?? {},
      codeFragments: parsedProfile.codeFragments ?? 0,
      discoveredPatterns: parsedProfile.discoveredPatterns ?? [],
      statistics: {
        ...defaultStatistics,
        ...(storedStatistics ?? {}),
        attributesCaught,
        fieldCaptureCounts,
        attributeCaptureCounts
      },
      seenPages: parsedProfile.seenPages ?? [
        ...(parsedProfile.hasSeenPoiIntroduction ? ['poi'] : []),
        ...(parsedProfile.hasSeenDungeonIntroduction ? ['dungeon'] : [])
      ],
      pointOfInterestCooldowns: parsedProfile.pointOfInterestCooldowns ?? {},
      dailyStreaks: parsedProfile.dailyStreaks ?? {
        captures: { lastDate: '', days: 0 },
        accessPoints: { lastDate: '', days: 0 }
      },
      ...(isDigimonCollectionSort(parsedProfile.digimonCollectionSort)
        ? {
            digimonCollectionSort: {
              method: parsedProfile.digimonCollectionSort.method,
              direction:
                parsedProfile.digimonCollectionSort.direction ??
                (parsedProfile.digimonCollectionSort.method === 'name'
                  ? 'ascending'
                  : 'descending')
            }
          }
        : {})
    }
  } catch {
    return null
  }
}
