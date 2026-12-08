import { useCallback, useState } from 'react'

import type {
  CaptureRewards,
  CapturedDigimon,
  DigimonEncounter,
  DigimonSpecies
} from '../../../Types'

import { DIGIMON_SPECIES } from '../../../Constants/Digimon.constants'
import {
  PLAYER_XP_NO_ERRORS_BONUS,
  PLAYER_XP_PER_CAPTURE
} from '../../../Constants/PlayerProgression.constants'
import { DIGITAL_ENERGY_PER_CAPTURE } from '../../../Constants/Progression.constants'
import { reverseGeocodeCity } from '../../Geo'
import { getRandomIntegerBetween } from './getRandomIntegerBetween.helper'

type AddDigimonResult = {
  digimon: CapturedDigimon
  persisted: boolean
}

type UseGameCaptureFlowProps = {
  addDigimon: (encounter: DigimonEncounter) => AddDigimonResult
  addCaptureRewards: (
    speciesId: string,
    digitalEnergy: number,
    noErrorsBonus?: number,
    codeFragmentReward?: number,
    fields?: string[],
    attribute?: DigimonSpecies['attribute'],
    patternDropChance?: number
  ) => { patternDiscovered: boolean } | null
  removeEncounter: (encounterId: string) => void
  updateDigimonCity: (digimonId: string, city: string) => boolean
  onTransition: () => void
  onClearEncounter: () => void
  onViewCapturedDigimon: (digimonId: string) => void
  onReturnToMap: () => void
}

const EMPTY_CAPTURE_REWARDS: CaptureRewards = {
  digitalEnergy: 0,
  speciesCode: 0,
  codeFragments: 0,
  patternDiscovered: false,
  experience: 0,
  noErrorsBonus: 0
}

export function useGameCaptureFlow({
  addDigimon,
  addCaptureRewards,
  removeEncounter,
  updateDigimonCity,
  onTransition,
  onClearEncounter,
  onViewCapturedDigimon,
  onReturnToMap
}: UseGameCaptureFlowProps) {
  const [lastCapturedDigimon, setLastCapturedDigimon] =
    useState<CapturedDigimon | null>(null)
  const [lastCaptureRewards, setLastCaptureRewards] = useState<CaptureRewards>(
    EMPTY_CAPTURE_REWARDS
  )
  const [captureFlashVisible, setCaptureFlashVisible] = useState(false)

  const handleCaptureSuccess = useCallback(
    (encounter: DigimonEncounter, noErrors: boolean) => {
      const result = addDigimon(encounter)
      const noErrorsBonus = noErrors ? PLAYER_XP_NO_ERRORS_BONUS : 0
      const species = DIGIMON_SPECIES[encounter.speciesId]
      const codeFragmentDrop = species?.codeFragmentDrop
      const codeFragments = codeFragmentDrop
        ? getRandomIntegerBetween(codeFragmentDrop.min, codeFragmentDrop.max)
        : 0
      const rewardResult =
        result.persisted &&
        species !== undefined &&
        addCaptureRewards(
          encounter.speciesId,
          DIGITAL_ENERGY_PER_CAPTURE,
          noErrorsBonus,
          codeFragments,
          species.fields,
          species.attribute,
          species.patternDropChance
        )

      setLastCaptureRewards(
        rewardResult
          ? {
              digitalEnergy: DIGITAL_ENERGY_PER_CAPTURE,
              speciesCode: 1,
              codeFragments,
              patternDiscovered: rewardResult.patternDiscovered,
              experience: PLAYER_XP_PER_CAPTURE,
              noErrorsBonus
            }
          : EMPTY_CAPTURE_REWARDS
      )
      removeEncounter(encounter.id)
      setLastCapturedDigimon(result.digimon)
      setCaptureFlashVisible(true)

      if (!encounter.city && result.persisted) {
        void reverseGeocodeCity(encounter).then((city) => {
          if (city) updateDigimonCity(result.digimon.id, city)
        })
      }
    },
    [addCaptureRewards, addDigimon, removeEncounter, updateDigimonCity]
  )

  const handleCaptureFlee = useCallback(
    (encounterId: string) => removeEncounter(encounterId),
    [removeEncounter]
  )

  const handleCaptureExit = useCallback(() => {
    onClearEncounter()
    onTransition()
  }, [onClearEncounter, onTransition])

  const handleViewCapturedDigimon = useCallback(() => {
    if (!lastCapturedDigimon) return

    onViewCapturedDigimon(lastCapturedDigimon.id)
    setLastCapturedDigimon(null)
    setLastCaptureRewards(EMPTY_CAPTURE_REWARDS)
  }, [lastCapturedDigimon, onViewCapturedDigimon])

  const handleSuccessReturn = useCallback(() => {
    setLastCapturedDigimon(null)
    setLastCaptureRewards(EMPTY_CAPTURE_REWARDS)
    onReturnToMap()
  }, [onReturnToMap])

  const handleCaptureFlashEnd = useCallback(() => {
    onClearEncounter()
    setCaptureFlashVisible(false)
  }, [onClearEncounter])

  return {
    lastCapturedDigimon,
    lastCaptureRewards,
    captureFlashVisible,
    handleCaptureSuccess,
    handleCaptureFlee,
    handleCaptureExit,
    handleViewCapturedDigimon,
    handleSuccessReturn,
    handleCaptureFlashEnd
  }
}
