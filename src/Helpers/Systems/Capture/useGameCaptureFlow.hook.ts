import { useCallback, useState } from 'react'

import type {
  CaptureRewards,
  CapturedDigimon,
  DigimonEncounter
} from '../../../Types'
import { reverseGeocodeCity } from '../../Geo'

import {
  PLAYER_XP_NO_ERRORS_BONUS,
  PLAYER_XP_PER_CAPTURE
} from '../../../Constants/PlayerProgression.constants'
import { DIGITAL_ENERGY_PER_CAPTURE } from '../../../Constants/Progression.constants'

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
  onClearEncounter: () => void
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
      const rewardsGranted =
        result.persisted &&
        addCaptureRewards(
          encounter.speciesId,
          DIGITAL_ENERGY_PER_CAPTURE,
          noErrorsBonus
        )

      setLastCaptureRewards(
   ...[truncated]