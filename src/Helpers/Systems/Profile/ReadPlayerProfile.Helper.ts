import { getDigimonCollectionSortDefaultDirection } from './GetDigimonCollectionSortDefaultDirection.Helper'
import { isDigimonCollectionSort } from './IsDigimonCollectionSort.Helper'
import { readPlayerProfileStatistics } from './ReadPlayerProfileStatistics.Helper'
import type { StoredPlayerProfile } from './StoredPlayerProfile.Type'

import type { PlayerProfile } from '@/Types/Index'

import { getPlayerCloudState } from '@/Helpers/Systems/PlayerCloud/PlayerCloudStore.Helper'

export function readPlayerProfile(
  storedProfile: StoredPlayerProfile | null | undefined = getPlayerCloudState()
    ?.profile
): PlayerProfile | null {
  if (!storedProfile) {
    return null
  }

  try {
    const parsedProfile = storedProfile

    const storedStatistics = parsedProfile.statistics
    const statistics = readPlayerProfileStatistics(storedStatistics)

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
      statistics,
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
