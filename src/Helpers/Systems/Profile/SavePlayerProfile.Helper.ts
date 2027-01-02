import { createEmptyPlayerProfileStatistics } from './CreateEmptyPlayerProfileStatistics.Helper'
import { writePlayerProfile } from './WritePlayerProfile.Helper'

import { updatePlayerCloudProfile } from '@/Helpers/Systems/PlayerCloud/Index'

export async function savePlayerProfile(name: string): Promise<void> {
  const savedProfile = writePlayerProfile({
    name,
    experience: 0,
    digitalEnergy: 0,
    availableGifts: 0,
    speciesCodes: {},
    codeFragments: 0,
    discoveredPatterns: [],
    statistics: createEmptyPlayerProfileStatistics(),
    seenPages: [],
    dailyStreaks: {
      captures: { lastDate: '', days: 0 },
      accessPoints: { lastDate: '', days: 0 }
    }
  })

  await updatePlayerCloudProfile(savedProfile)
}
