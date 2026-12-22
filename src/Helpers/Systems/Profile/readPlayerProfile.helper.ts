import type { DigimonAttribute, PlayerProfile } from '../../../Types'

import { DIGIMON_SPECIES } from '../../../Constants/Digimon.constants'

import { getPlayerCloudState } from '../PlayerCloud/playerCloudStore.helper'
import { createEmptyPlayerProfileStatistics } from './createEmptyPlayerProfileStatistics.helper'
import { isDigimonCollectionSort } from './isDigimonCollectionSort.helper'
import { isPlayerProfile } from './isPlayerProfile.helper'

import { DIGIMON_FIELD_BY_NAME } from '../../../GameData/Fields'

export function readPlayerProfile(
  cloudState = getPlayerCloudState()
): PlayerProfile | null {
  if (!cloudState) {
    return null
  }

  try {
    const parsedProfile: unknown = cloudState.profile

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
      availableGifts: parsedProfile.availableGifts ?? 0,
      speciesCodes: parsedProfile.speciesCodes ?? {},
      fieldCodes: Object.fromEntries(
        Object.entries(parsedProfile.fieldCodes ?? {}).filter(
          ([field, quantity]) =>
            DIGIMON_FIELD_BY_NAME[field] && quantity > 0
        )
      ),
      attributeCodes: parsedProfile.attributeCodes ?? {},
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
