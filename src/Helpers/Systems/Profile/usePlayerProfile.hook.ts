import { useEffect, useState } from 'react'

import type {
  DigimonAttribute,
  DigimonCollectionSort,
  DigimonTrainingCost,
  PlayerProfile
} from '../../../Types'
import {
  PLAYER_XP_NO_ERRORS_BONUS,
  PLAYER_XP_PER_CAPTURE,
  PLAYER_XP_PER_POINT_OF_INTEREST
} from '../../../Constants/PlayerProgression.constants'
import { readPlayerProfile } from './readPlayerProfile.helper'
import { writePlayerProfile } from './writePlayerProfile.helper'
import { createEmptyPlayerProfileStatistics } from './createEmptyPlayerProfileStatistics.helper'
import { getUpdatedCaptureStatistics } from './getUpdatedCaptureStatistics.helper'
import { getDailyActivityProgress } from './getDailyActivityProgress.helper'
import { shouldDropPattern } from '../Patterns/shouldDropPattern.helper'
import {
  runPlayerCloudBatch,
  subscribePlayerCloudState
} from '../PlayerCloud/playerCloudStore.helper'

const FIRST_SPECIES_CAPTURE_BONUS_XP = 500

export function usePlayerProfile() {
  const [profile, setProfile] = useState<PlayerProfile | null>(
    readPlayerProfile
  )

  useEffect(
    () => subscribePlayerCloudState(() => setProfile(readPlayerProfile())),
    []
  )

  function saveProfile(name: string) {
    const savedProfile = writePlayerProfile({
      name,
      experience: 0,
      digitalEnergy: 0,
      speciesCodes: {},
      codeFragments: 0,
      discoveredPatterns: [],
      statistics: createEmptyPlayerProfileStatistics(),
      seenPages: []
    })

    setProfile(savedProfile)
  }

  function renamePlayerName(name: string): boolean {
    const normalizedName = name.trim()
    if (!profile || !normalizedName) return false

    try {
      const savedProfile = writePlayerProfile({
        ...profile,
        name: normalizedName
      })
      setProfile(savedProfile)
      return true
    } catch {
      return false
    }
  }

  function saveDigimonCollectionSort(
    digimonCollectionSort: DigimonCollectionSort
  ) {
    if (!profile) return

    const savedProfile = writePlayerProfile({
      ...profile,
      digimonCollectionSort
    })

    setProfile(savedProfile)
  }

  function addCaptureRewards(
    speciesId: string,
    digitalEnergyReward: number,
    noErrorsBonus = 0,
    codeFragmentReward = 0,
    fields: string[] = [],
    attribute: DigimonAttribute = 'None',
    patternDropChance = 0
  ): {
    patternDiscovered: boolean
    firstSpeciesBonus: number
    dailyBonus: number
  } | null {
    if (
      !profile ||
      !speciesId.trim() ||
      !Number.isSafeInteger(digitalEnergyReward) ||
      digitalEnergyReward < 0 ||
      !Number.isSafeInteger(noErrorsBonus) ||
      noErrorsBonus < 0 ||
      noErrorsBonus > PLAYER_XP_NO_ERRORS_BONUS ||
      !Number.isSafeInteger(codeFragmentReward) ||
      codeFragmentReward < 0 ||
      !Number.isFinite(patternDropChance) ||
      patternDropChance < 0 ||
      patternDropChance > 1
    ) {
      return null
    }

    const isFirstSpeciesCapture =
      !profile.statistics.speciesCaught.includes(speciesId)
    const dailyProgress = getDailyActivityProgress(
      profile.dailyStreaks?.captures
    )
    const firstSpeciesBonus = isFirstSpeciesCapture
      ? FIRST_SPECIES_CAPTURE_BONUS_XP
      : 0
    const dailyBonus = dailyProgress.bonusExperience
    const patternDiscovered =
      !profile.discoveredPatterns.includes(speciesId) &&
      shouldDropPattern(patternDropChance)

    try {
      const savedProfile = writePlayerProfile({
        ...profile,
        discoveredPatterns: patternDiscovered
          ? [...profile.discoveredPatterns, speciesId]
          : profile.discoveredPatterns,
        experience:
          profile.experience +
          PLAYER_XP_PER_CAPTURE +
          noErrorsBonus +
          firstSpeciesBonus +
          dailyBonus,
        digitalEnergy: profile.digitalEnergy + digitalEnergyReward,
        speciesCodes: {
          ...profile.speciesCodes,
          [speciesId]: (profile.speciesCodes[speciesId] ?? 0) + 1
        },
        codeFragments: profile.codeFragments + codeFragmentReward,
        dailyStreaks: {
          captures: dailyProgress.streak,
          accessPoints: profile.dailyStreaks?.accessPoints ?? {
            lastDate: '',
            days: 0
          }
        },
        statistics: getUpdatedCaptureStatistics(
          profile.statistics,
          speciesId,
          fields,
          attribute
        )
      })

      setProfile(savedProfile)
      return { patternDiscovered, firstSpeciesBonus, dailyBonus }
    } catch {
      return null
    }
  }

  function markPageSeen(pageId: string): boolean {
    if (!profile || !pageId.trim()) return false
    try {
      const savedProfile = writePlayerProfile({
        ...profile,
        seenPages: [...profile.seenPages, pageId]
      })
      setProfile(savedProfile)
      return true
    } catch {
      return false
    }
  }

  function updateDigitamaStatistic(
    statistic: 'digitamasFound' | 'digitamasHatched'
  ): boolean {
    if (!profile) return false

    try {
      const savedProfile = writePlayerProfile({
        ...profile,
        statistics: {
          ...profile.statistics,
          [statistic]: profile.statistics[statistic] + 1
        }
      })

      setProfile(savedProfile)
      return true
    } catch {
      return false
    }
  }

  async function collectPointOfInterestReward(
    pointId: string,
    cooldownDurationMs: number
  ): Promise<number | null> {
    const normalizedPointId = pointId.trim()

    if (
      !profile ||
      !normalizedPointId ||
      !Number.isSafeInteger(cooldownDurationMs) ||
      cooldownDurationMs <= 0
    ) {
      return null
    }

    const now = Date.now()
    const currentCooldown =
      profile.pointOfInterestCooldowns?.[normalizedPointId] ?? 0

    if (currentCooldown > now) return null

    const cooldownUntil = now + cooldownDurationMs
    if (!Number.isSafeInteger(cooldownUntil)) return null

    const dailyProgress = getDailyActivityProgress(
      profile.dailyStreaks?.accessPoints
    )

    await runPlayerCloudBatch(() => {
      const savedProfile = writePlayerProfile({
        ...profile,
        experience:
          profile.experience +
          PLAYER_XP_PER_POINT_OF_INTEREST +
          dailyProgress.bonusExperience,
        digitalEnergy:
          profile.digitalEnergy + dailyProgress.bonusDigitalEnergy,
        dailyStreaks: {
          captures: profile.dailyStreaks?.captures ?? {
            lastDate: '',
            days: 0
          },
          accessPoints: dailyProgress.streak
        },
        pointOfInterestCooldowns: {
          ...profile.pointOfInterestCooldowns,
          [normalizedPointId]: cooldownUntil
        }
      })

      setProfile(savedProfile)
    })

    return cooldownUntil
  }

  function addSpeciesCode(speciesId: string, quantity = 1): boolean {
    if (!profile || !speciesId.trim() || !Number.isSafeInteger(quantity) || quantity <= 0) {
      return false
    }

    try {
      const savedProfile = writePlayerProfile({
        ...profile,
        speciesCodes: {
          ...profile.speciesCodes,
          [speciesId]: (profile.speciesCodes[speciesId] ?? 0) + quantity
        }
      })

      setProfile(savedProfile)
      return true
    } catch {
      return false
    }
  }

  function spendTrainingResources(
    speciesId: string,
    cost: DigimonTrainingCost
  ): boolean {
    if (!profile || !speciesId.trim()) return false

    const speciesCodeCount = profile.speciesCodes[speciesId] ?? 0

    if (
      profile.digitalEnergy < cost.digitalEnergy ||
      speciesCodeCount < cost.speciesCode
    ) {
      return false
    }

    try {
      const savedProfile = writePlayerProfile({
        ...profile,
        digitalEnergy: profile.digitalEnergy - cost.digitalEnergy,
        speciesCodes: {
          ...profile.speciesCodes,
          [speciesId]: speciesCodeCount - cost.speciesCode
        }
      })

      setProfile(savedProfile)
      return true
    } catch {
      return false
    }
  }

  return {
    profile,
    saveProfile,
    renamePlayerName,
    saveDigimonCollectionSort,
    addCaptureRewards,
    collectPointOfInterestReward,
    addSpeciesCode,
    spendTrainingResources,
    recordDigitamaFound: () => updateDigitamaStatistic('digitamasFound'),
    recordDigitamaHatched: () => updateDigitamaStatistic('digitamasHatched'),
    markPoiIntroductionSeen: () => markPageSeen('poi'),
    markDungeonIntroductionSeen: () => markPageSeen('dungeon'),
    markPageSeen
  }
}
