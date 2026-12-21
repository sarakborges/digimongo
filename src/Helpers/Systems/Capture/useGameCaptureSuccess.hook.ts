import { useCallback, useRef, useState } from 'react'

import type {
  CaptureRewards,
  CapturedDigimon,
  DigimonEncounter
} from '../../../Types'
import { getTexts } from '../../Language'
import { readPlayerCollection } from '../Collection/readPlayerCollection.helper'
import { performPlayerCaptureAction } from '../PlayerCloud/playerCloudStore.helper'
import { isCaptureActionResult } from './isCaptureActionResult.helper'
import { useMutation } from '@tanstack/react-query'

const EMPTY_CAPTURE_REWARDS: CaptureRewards = {
  digitalEnergy: 0,
  speciesCode: 0,
  fieldCodes: [],
  attributeCodes: [],
  codeFragments: 0,
  patternDiscovered: false,
  experience: 0,
  firstSpeciesBonus: 0,
  dailyBonus: 0,
  noErrorsBonus: 0
}

type SaveCaptureVariables = {
  spawnId: string
  noErrors: boolean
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
  const pendingNoErrorsRef = useRef(false)
  const { mutateAsync: saveCaptureMutation } = useMutation({
    mutationKey: ['player-cloud', 'capture'],
    mutationFn: ({ spawnId, noErrors }: SaveCaptureVariables) =>
      performPlayerCaptureAction(spawnId, noErrors),
    retry: false
  })

  const saveCapture = useCallback(
    async (spawnId: string, noErrors: boolean) => {
      const result = await saveCaptureMutation({ spawnId, noErrors })

      if (!isCaptureActionResult(result)) {
        throw new Error('O servidor retornou uma resposta de captura inválida.')
      }

      const digimon = readPlayerCollection().find(
        (entry) => entry.id === result.digimon.id
      )

      if (!digimon) {
        throw new Error(
          'O Digimon capturado não foi encontrado no estado do jogador.'
        )
      }

      setLastCapturedDigimon(digimon)
      setLastCaptureRewards(result.rewards)
      setCaptureSaveError(null)
    },
    [saveCaptureMutation]
  )

  const handleCaptureSuccess = useCallback(
    async (encounter: DigimonEncounter, noErrors: boolean) => {
      if (isSavingCapture || pendingSpawnIdRef.current) return

      pendingSpawnIdRef.current = encounter.id
      pendingNoErrorsRef.current = noErrors
      setPendingSpeciesId(encounter.speciesId)
      setCaptureFlashVisible(true)
      setIsSavingCapture(true)
      setCaptureSaveError(null)

      try {
        await saveCapture(encounter.id, noErrors)
      } catch (error) {
        console.error('Could not save the captured Digimon.', error)
        setCaptureSaveError(getTexts('GAME_CAPTURE_SAVE_ERROR'))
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
      await saveCapture(spawnId, pendingNoErrorsRef.current)
    } catch (error) {
      console.error('Could not retry the captured Digimon save.', error)
      setCaptureSaveError(getTexts('GAME_CAPTURE_SAVE_ERROR'))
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
    pendingNoErrorsRef.current = false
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
