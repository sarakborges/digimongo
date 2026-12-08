import { useCallback, useState } from 'react'

import type {
  CapturedDigimon,
  CaptureRewards,
  DigimonEncounter
} from '../../../Types'

import { DIGITAL_ENERGY_PER_CAPTURE } from '../../../Constants/Progression.constants'
import {
  PLAYER_XP_NO_ERRORS_BONUS,
  PLAYER_XP_PER_CAPTURE
} from '../../../Constants/PlayerProgression.constants'

import { reverseGeocodeCity } from '../../Geo'

type AddDigimonResult = {
  digimon: CapturedDigimon
  persisted: boolean
}

type UseGameCaptureFlowProps = {
  addDigimon: (encounter: DigimonEncounter) => AddDigimonResult
  addCaptureRewards: (
    speciesId: string,
    digitalEnergy: number,
    noErrorsBonus?: number
  ) => boolean
  removeEncounter: (encounterId: string) => void
  updateDigimonCity: (digimonId: string, city: string) => boolean
  onTransition: () => void
  onViewCapturedDigimon: (digimonId: string) => void
  onReturnToMap: () => void
}

const EMPTY_CAPTURE_REWARDS: CaptureRewards = {
  digitalEnergy: 0,
  speciesCode: 0,
  experience: 0,
  noErrorsBonus: 0
}

export function useGameCaptureFlow({
  addDigimon,
  addCaptureRewards,
  removeEncounter,
  updateDigimonCity,
  onTransition,
  onViewCapturedDigimon,
  onReturnToMap
}: UseGameCaptureFlowProps) {
  const [selectedEncounter, setSelectedEncounter] =
    useState<DigimonEncounter | null>(null)
  const [lastCapturedDigimon, setLastCapturedDigimon] =
    useState<CapturedDigimon | null>(null)
  const [lastCaptureRewards, setLastCaptureRewards] =
    useState<CaptureRewards>(EMPTY_CAPTURE_REWARDS)
  const [captureFlashVisible, setCaptureFlashVisible] = useState(false)

  const handleEncounterSelect = useCallback(
    (encounter: DigimonEncounter) => {
      setSelectedEncounter(encounter)
      onTransition()
    },
    [onTransition]
  )

  const handleCaptureSuccess = useCallback(
    (encounter: DigimonEncounter, noErrors: boolean) => {
      const result = addDigimon(encounter)
      const noErrorsBonus = noErrors ? PLAYER_XP_NO_ERRORS_BONUS : 0
      const rewardsGranted =
        result.persisted &&
        addCaptureRewards(
          encounter.speciesId,
          DIGITAL_ENERGY_PER_CAPTURE,
          noErrorsBonus
        )

      setLastCaptureRewards(
        rewardsGranted
          ? {
              digitalEnergy: DIGITAL_ENERGY_PER_CAPTURE,
              speciesCode: 1,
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
          if (city) {
            updateDigimonCity(result.digimon.id, city)
          }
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
    setSelectedEncounter(null)
    onTransition()
  }, [onTransition])

  const handleViewCapturedDigimon = useCallback(() => {
    if (!lastCapturedDigimon) {
      return
    }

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
    setSelectedEncounter(null)
    setCaptureFlashVisible(false)
  }, [])

  return {
    selectedEncounter,
    lastCapturedDigimon,
    lastCaptureRewards,
    captureFlashVisible,
    handleEncounterSelect,
    handleCaptureSuccess,
    handleCaptureFlee,
    handleCaptureExit,
    handleViewCapturedDigimon,
    handleSuccessReturn,
    handleCaptureFlashEnd
  }
}
