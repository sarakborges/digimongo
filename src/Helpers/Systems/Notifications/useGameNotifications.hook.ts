import { useCallback, useEffect, useRef, useState } from 'react'

import type { GameToast, PlayerDigitama, PlayerProfile } from '../../../Types'
import { getTexts } from '../../Language'
import { getPlayerExperienceProgress } from '../../Progression/getPlayerExperienceProgress.helper'

import { DIGIMON_SPECIES } from '../../../Constants/Digimon.constants'

type PreviousPlayerRewards = Pick<
  PlayerProfile,
  'experience' | 'digitalEnergy' | 'speciesCodes' | 'codeFragments'
>

type UseGameNotificationsProps = {
  profile: PlayerProfile | null
  digitamas: PlayerDigitama[]
}

export function useGameNotifications({
  profile,
  digitamas
}: UseGameNotificationsProps) {
  const previousPlayerLevelRef = useRef<number | null>(null)
  const previousPlayerRewardsRef = useRef<PreviousPlayerRewards | null>(null)
  const previousDigitamaIdsRef = useRef<Set<string> | null>(null)
  const gameToastIdRef = useRef(0)

  const [levelUpLevel, setLevelUpLevel] = useState<number | null>(null)
  const [gameToasts, setGameToasts] = useState<GameToast[]>([])

  const enqueueGameToast = useCallback((message: string) => {
    gameToastIdRef.current += 1
    const id = gameToastIdRef.current

    setGameToasts((currentToasts) => [
      ...currentToasts,
      { id, message: message.toUpperCase() }
    ])
  }, [])

  const dismissGameToast = useCallback((toastId: number) => {
    setGameToasts((currentToasts) =>
      currentToasts.filter(({ id }) => id !== toastId)
    )
  }, [])

  const dismissLevelUp = useCallback(() => {
    setLevelUpLevel(null)
  }, [])

  useEffect(() => {
    if (!profile) {
      previousPlayerLevelRef.current = null
      return
    }

    const currentLevel = getPlayerExperienceProgress(profile.experience).level
    const previousLevel = previousPlayerLevelRef.current

    if (previousLevel !== null && currentLevel > previousLevel) {
      setLevelUpLevel(currentLevel)
    }

    previousPlayerLevelRef.current = currentLevel
  }, [profile?.experience])

  useEffect(() => {
    if (!profile) {
      previousPlayerRewardsRef.current = null
      return
    }

    const previousRewards = previousPlayerRewardsRef.current

    if (previousRewards) {
      const experienceGained = profile.experience - previousRewards.experience
      const digitalEnergyGained =
        profile.digitalEnergy - previousRewards.digitalEnergy
      const codeFragmentsGained =
        profile.codeFragments - previousRewards.codeFragments
      const speciesCodeGains = Object.entries(profile.speciesCodes).map(
        ([speciesId, amount]) => ({
          speciesId,
          gained: amount - (previousRewards.speciesCodes[speciesId] ?? 0)
        })
      )
      const isCaptureReward =
        digitalEnergyGained > 0 ||
        codeFragmentsGained > 0 ||
        speciesCodeGains.some(({ gained }) => gained > 0)

      if (!isCaptureReward) {
        if (experienceGained > 0) {
          enqueueGameToast(`+${experienceGained} EXP`)
        }

        if (digitalEnergyGained > 0) {
          enqueueGameToast(
            `+${digitalEnergyGained} ${getTexts('DIGITAL_ENERGY_LABEL')}`
          )
        }

        if (codeFragmentsGained > 0) {
          enqueueGameToast(
            `+${codeFragmentsGained} ${getTexts('GAME_CAPTURE_CODE_FRAGMENTS_LABEL')}`
          )
        }

        speciesCodeGains.forEach(({ speciesId, gained }) => {
          if (gained <= 0) {
            return
          }

          const speciesName = DIGIMON_SPECIES[speciesId]?.name ?? speciesId
          const codeName = getTexts('DIGIMON_SPECIES_CODE_LABEL', {
            '{{NAME}}': speciesName
          })

          enqueueGameToast(`+${gained} ${codeName}`)
        })
      }
    }

    previousPlayerRewardsRef.current = {
      experience: profile.experience,
      digitalEnergy: profile.digitalEnergy,
      speciesCodes: { ...profile.speciesCodes },
      codeFragments: profile.codeFragments
    }
  }, [profile, enqueueGameToast])

  useEffect(() => {
    if (!profile) {
      previousDigitamaIdsRef.current = null
      return
    }

    const previousDigitamaIds = previousDigitamaIdsRef.current
    const currentDigitamaIds = new Set(digitamas.map(({ id }) => id))

    if (previousDigitamaIds) {
      const digitamasGained = digitamas.filter(
        ({ id }) => !previousDigitamaIds.has(id)
      ).length

      if (digitamasGained > 0) {
        const digitamaLabel = getTexts(
          digitamasGained === 1
            ? 'GAME_COLLECTION_DIGITAMA_ENTRY_TITLE'
            : 'GAME_COLLECTION_DIGITAMAS_TITLE'
        )

        enqueueGameToast(`+${digitamasGained} ${digitamaLabel}`)
      }
    }

    previousDigitamaIdsRef.current = currentDigitamaIds
  }, [digitamas, profile, enqueueGameToast])

  return {
    gameToasts,
    dismissGameToast,
    levelUpLevel,
    dismissLevelUp
  }
}
