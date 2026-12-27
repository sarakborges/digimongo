import type { DigimonAttribute, PlayerProfile } from '../../../Types'
import type { StoredPlayerProfile } from './isPlayerProfile.helper'

import { DIGIMON_SPECIES } from '../../../Constants/Digimon.constants'

import { getPlayerCloudState } from '../PlayerCloud/playerCloudStore.helper'
import {
  createEmptyPlayerProfileStatistics
} from './createEmptyPlayerProfileStatistics.helper'
import { getDigimonCollectionSortDefaultDirection } from './getDigimonCollectionSortDefaultDirection.helper'
import { isDigimonCollectionSort } from './isDigimonCollectionSort.helper'

export function readPlayerProfile(
  storedProfile:
    | StoredPlayerProfile
    | null
    | undefined = getPlayerCloudState()?.profile
): PlayerProfile | null {
  if (!storedProfile) {
    return null
  }

  try {
    const parsedProfile = storedProfile

    const storedStatistics = parsedProfile.statistics
    const defaultStatistics = createEmptyPlayerProfileStatistics()
    const fieldCaptureCounts =
      storedStatistics?.fieldCaptureCounts ??
      Object.fromEntries(
        (storedStatistics?.fieldsCaught ?? []).map((field) => [field, 1])
      )
    const storedAttributeCounts = {
      ...((storedStatistics?.attributeCaptureCounts as
        Record<string, number> | undefined) ??
        Object.fromEntries(
          (storedStatistics?.attributesCaught ?? []).map((attribute) => [
            String(attribute) === 'None' ? 'No Attribute' : attribute,
            1
          ])
        ))
    }
    const legacyNoAttributeCount = storedAttributeCounts.None ?? 0
    delete storedAttributeCounts.None
    if (legacyNoAttributeCount > 0) {
      storedAttributeCounts['No Attribute'] =
        (storedAttributeCounts['No Attribute'] ?? 0) +
        legacyNoAttributeCount
    }

    const capturedSpeciesWithoutAttribute = (
      storedStatistics?.speciesCaught ?? []
    ).some(
      (speciesId) =>
        DIGIMON_SPECIES[speciesId]?.attribute === 'No Attribute'
    )
    const storedAttributesCaught: DigimonAttribute[] = (
      storedStatistics?.attributesCaught ?? []
    ).map((attribute) =>
      String(attribute) === 'None' ? 'No Attribute' : attribute
    )
    const attributesCaught: DigimonAttribute[] =
      capturedSpeciesWithoutAttribute
      ? [
          ...new Set<DigimonAttribute>([
            ...storedAttributesCaught,
            'No Attribute'
          ])
        ]
      : storedAttributesCaught

    if (capturedSpeciesWithoutAttribute) {
      storedAttributeCounts['No Attribute'] = Math.max(
        1,
        storedAttributeCounts['No Attribute'] ?? 0
      )
    }

    return {
      name: parsedProfile.name.trim(),
      experience: parsedProfile.experience ?? 0,
      digitalEnergy: parsedProfile.digitalEnergy ?? 0,
      availableGifts: parsedProfile.availableGifts ?? 0,
      speciesCodes: parsedProfile.speciesCodes ?? {},
      fieldCodes: parsedProfile.fieldCodes ?? {},
      attributeCodes: parsedProfile.attributeCodes ?? {},
      codeFragments: parsedProfile.codeFragments ?? 0,
      discoveredPatterns: parsedProfile.discoveredPatterns ?? [],
      statistics: {
        ...defaultStatistics,
        ...(storedStatistics ?? {}),
        attributesCaught,
        fieldCaptureCounts,
        attributeCaptureCounts: storedAttributeCounts as Partial<
          Record<DigimonAttribute, number>
        >
      },
      seenPages: parsedProfile.seenPages ?? [
        ...(parsedProfile.hasSeenPoiIntroduction ? ['poi'] : []),
        ...(parsedProfile.hasSeenDungeonIntroduction ? ['dungeon'] : [])
      ],
      pointOfInterestCooldowns:
        parsedProfile.pointOfInterestCooldowns ?? {},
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
                getDigimonCollectionSortDefaultDirection(
                  parsedProfile.digimonCollectionSort.method
                )
            }
          }
        : {})
    }
  } catch {
    return null
  }
}
