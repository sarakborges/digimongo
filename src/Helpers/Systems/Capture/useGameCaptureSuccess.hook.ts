import { useCallback, useState } from 'react'

import type {
  CaptureRewards,
  CapturedDigimon,
  DigimonEncounter,
  DigimonSpecies
} from '../../../Types'
import { reverseGeocodeCity } from '../../Geo'
import { getTextLanguage } from '../../Language'
import { getRandomIntegerBetween } from './getRandomIntegerBetween.helper'

import { DIGIMON_SPECIES } from '../../../Constants/Digimon.constants'
import {
  PLAYER_XP_NO_ERRORS_BONUS,
  PLAYER_XP_PER_CAPTURE
} from '../../../Constants/PlayerProgression.constants'
import { DIGITAL_ENERGY_PER_CAPTURE } from '../../../Constants/Progression.constants'

type AddDigimonResult = {
  digimon: CapturedDigimon
  persisted: boolean
}

type UseGameCaptureSuccessProps = {
  addDigimon: (encounter: DigimonEncounter) => AddDigimonResult
  addCaptureRewards: (
    speciesId: string,
    digitalEnergy: number,
    noErrorsBonus?: number,
    codeFragmentReward?: number,
    fields?: string[],
    attribute?: DigimonSpecies['attribute'],
    patternDropChance?: number
  ) => { patternDiscovered: boolean; bonusExperience: number } | null
  removeEncounter: (encounterId: string) => void
  updateDigimonCity: (digimonId: string, city: string) => boolean
  onClearEncounter: () => void
}

const EMPTY_CAPTURE_REWARDS: CaptureRewards = {
  digitalEnergy: 0,
  speciesCode: 0,
  codeFragments: 0,
  patternDiscovered: false,
  experience: 0,
  noErrorsBonus: 0
}

export function useGameCaptureSuccess({
  addDigimon,
  addCaptureRewards,
  removeEncounter,
  updateDigimonCity,
  onClearEncounter
}: UseGameCaptureSuccessProps) {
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
      const codeFragments = result.persisted
        ? getRandomIntegerBetween(
            Math.max(
              1,
              Math.ceil(species.codeFragmentDrop.min / 2)
            ),
            Math.max(
              1,
              Math.ceil(species.codeFragmentDrop.max / 2)
            )
          )
        : 0
      const rewardResult = result.persisted
        ? addCaptureRewards(
            encounter.speciesId,
            DIGITAL_ENERGY_PER_CAPTURE,
            noErrorsBonus,
            codeFragments,
            species.fields,
            species.attribute,
            species.patternDropChance
          )
        : null

      setLastCaptureRewards(
        rewardResult
          ? {
              digitalEnergy: DIGITAL_ENERGY_PER_CAPTURE,
              speciesCode: 1,
              codeFragments,
              patternDiscovered: rewardResult.patternDiscovered,
              experience:
                PLAYER_XP_PER_CAPTURE + rewardResult.bonusExperience,
              noErrorsBonus
            }
          : EMPTY_CAPTURE_REWARDS
      )
      removeEncounter(encounter.id)
      setLastCapturedDigimon(result.digimon)
      setCaptureFlashVisible(true)

      if (!encounter.city && result.persisted) {
        void reverseGeocodeCity(encounter, getTextLanguage()).then((city) => {
          if (city) updateDigimonCity(result.digimon.id, city)
        })
      }
    },
    [addCaptureRewards, addDigimon, removeEncounter, updateDigimonCity]
  )

  const clearLastCapture = useCallback(() => {
    setLastCapturedDigimon(null)
    setLastCaptureRewards(EMPTY_CAPTURE_REWARDS)
  }, [])

  const handleCaptureFlashEnd = useCallback(() => {
    onClearEncounter()
    setCaptureFlashVisible(false)
  }, [onClearEncounter])

  return {
    lastCapturedDigimon,
    lastCaptureRewards,
    captureFlashVisible,
    handleCaptureSuccess,
    handleCaptureFlashEnd,
    clearLastCapture
  }
}
