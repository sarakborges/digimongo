import { useCallback, useRef, useState } from 'react'

import type {
  CaptureRewards,
  CapturedDigimon,
  DigimonEncounter
} from '../../../Types'
import { getTexts } from '../../Language'
import { performPlayerCloudAction } from '../PlayerCloud/playerCloudStore.helper'

const EMPTY_CAPTURE_REWARDS: CaptureRewards = {
  digitalEnergy: 0,
  speciesCode: 0,
  codeFragments: 0,
  patternDiscovered: false,
  experience: 0,
  firstSpeciesBonus: 0,
  dailyBonus: 0
}

type CaptureActionResult = {
  digimon: CapturedDigimon
  rewards: CaptureRewards
  state: unknown
  replayed: boolean
}

type UseGameCaptureSuccessProps = {
  onClearEncounter: () => void
}

export function useGameCaptureSuccess({
  onClearEncounter
}: UseGameCaptureSuccessProps) {
  const [lastCapturedDigimon, setLastCapturedDigimon] =
    useState<CapturedDigimon | null>(null)
  const [pendingSpeciesId, setPendingSpeciesId] = useState<string | null>(null)
  const [lastCaptureRewards, setLastCaptureRewards] = useState<CaptureRewards>(
    EMPTY_CAPTURE_REWARDS
  )
  const [captureFlashVisible, setCaptureFlashVisible] = useState(false)
  const [isSavingCapture, setIsSavingCapture] = useState(false)
  const [captureSaveError, setCaptureSaveError] = useState<string | null>(null)
  const pendingSpawnIdRef = useRef<string | null>(null)

  const saveCapture = useCallback(async (spawnId: string) => {
    const result = await performPlayerCloudAction<CaptureActionResult>(
      '/api/players/captures',
      { spawnId }
    )

    setLastCapturedDigimon(result.digimon)
    setLastCaptureRewards(result.rewards)
    setCaptureSaveError(null)
  }, [])

  const handleCaptureSuccess = useCallback(
    async (encounter: DigimonEncounter) => {
      if (isSavingCapture || pendingSpawnIdRef.current) return

      pendingSpawnIdRef.current = encounter.id
      setPendingSpeciesId(encounter.speciesId)
      setCaptureFlashVisible(true)
      setIsSavingCapture(true)
      setCaptureSaveError(null)

      try {
        await saveCapture(encounter.id)
      } catch (error) {
        console.error('Could not save the captured Digimon.', error)
        setCaptureSaveError(
          error instanceof Error
            ? error.message
            : getTexts('GAME_CAPTURE_SAVE_ERROR')
        )
      } finally {
        setIsSavingCapture(false)
      }
    },
    [isSavingCapture, saveCapture]
  )

  const retryCaptureSave = useCallback(async () => {
    const spawnId = pendingSpawnIdRef.current

    if (!spawnId || isSavingCapture) return

    setIsSavingCapture(true)
    setCaptureSaveError(null)

    try {
      await saveCapture(spawnId)
    } catch (error) {
      console.error('Could not retry the captured Digimon save.', error)
      setCaptureSaveError(
        error instanceof Error
          ? error.message
          : 'Não foi possível salvar a captura.'
      )
    } finally {
      setIsSavingCapture(false)
    }
  }, [isSavingCapture, saveCapture])

  const clearLastCapture = useCallback(() => {
    setLastCapturedDigimon(null)
    setPendingSpeciesId(null)
    setLastCaptureRewards(EMPTY_CAPTURE_REWARDS)
    setCaptureSaveError(null)
    setCaptureFlashVisible(false)
    pendingSpawnIdRef.current = null
  }, [])

  const handleCaptureFlashEnd = useCallback(() => {
    onClearEncounter()
    setCaptureFlashVisible(false)
  }, [onClearEncounter])

  return {
    lastCapturedDigimon,
    pendingSpeciesId,
    lastCaptureRewards,
    captureFlashVisible,
    isSavingCapture,
    captureSaveError,
    handleCaptureSuccess,
    retryCaptureSave,
    handleCaptureFlashEnd,
    clearLastCapture
  }
}
