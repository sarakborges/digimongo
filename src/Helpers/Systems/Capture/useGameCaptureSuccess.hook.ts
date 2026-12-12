import { useCallback, useRef, useState } from 'react'

import type {
  CaptureRewards,
  CapturedDigimon,
  DigimonEncounter,
  DigimonSpecies
} from '../../../Types'
import { reverseGeocodeCity } from '../../Geo'
import { getTextLanguage } from '../../Language'
import {
  flushPlayerCloudChanges,
  runPlayerCloudBatch
} from '../PlayerCloud/playerCloudStore.helper'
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
  ) => {
    patternDiscovered: boolean
    firstSpeciesBonus: number
    dailyBonus: number
  } | null
  removeEncounter: (encounterId: string) => Promise<void>
  updateDigimonCity: (digimonId: string, city: string) => boolean
  onClearEncounter: () => void
}

const EMPTY_CAPTURE_REWARDS: CaptureRewards = {
  digitalEnergy: 0,
  speciesCode: 0,
  codeFragments: 0,
  patternDiscovered: false,
  experience: 0,
  firstSpeciesBonus: 0,
  dailyBonus: 0,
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
  const [isSavingCapture, setIsSavingCapture] = useState(false)
  const [captureSaveError, setCaptureSaveError] = useState<string | null>(null)
  const pendingDigimonRef = useRef<CapturedDigimon | null>(null)
  const pendingEncounterRef = useRef<DigimonEncounter | null>(null)

  const finishCapture = useCallback((digimon: CapturedDigimon) => {
    setLastCapturedDigimon(digimon)
    setCaptureSaveError(null)
    setCaptureFlashVisible(true)
  }, [])

  const updateCapturedDigimonCity = useCallback(
    (digimon: CapturedDigimon) => {
      const encounter = pendingEncounterRef.current
      if (!encounter || encounter.city) return

      void reverseGeocodeCity(encounter, getTextLanguage()).then((city) => {
        if (city) updateDigimonCity(digimon.id, city)
      })
    },
    [updateDigimonCity]
  )

  const handleCaptureSuccess = useCallback(
    async (encounter: DigimonEncounter, noErrors: boolean) => {
      if (isSavingCapture || lastCapturedDigimon) return

      setIsSavingCapture(true)
      setCaptureSaveError(null)
      pendingEncounterRef.current = encounter

      try {
        const captureResult: { digimon: CapturedDigimon | null } = {
          digimon: null
        }

        if (!pendingDigimonRef.current) {
          await runPlayerCloudBatch(async () => {
            const result = addDigimon(encounter)
            const noErrorsBonus = noErrors ? PLAYER_XP_NO_ERRORS_BONUS : 0
            const species = DIGIMON_SPECIES[encounter.speciesId]
            const codeFragments = result.persisted
              ? getRandomIntegerBetween(1, 2)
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

            pendingDigimonRef.current = result.digimon
            captureResult.digimon = result.digimon
            setLastCaptureRewards(
              rewardResult
                ? {
                    digitalEnergy: DIGITAL_ENERGY_PER_CAPTURE,
                    speciesCode: 1,
                    codeFragments,
                    patternDiscovered: rewardResult.patternDiscovered,
                    experience: PLAYER_XP_PER_CAPTURE,
                    firstSpeciesBonus: rewardResult.firstSpeciesBonus,
                    dailyBonus: rewardResult.dailyBonus,
                    noErrorsBonus
                  }
                : EMPTY_CAPTURE_REWARDS
            )
            finishCapture(result.digimon)
            await removeEncounter(encounter.id)
          })
        } else {
          await flushPlayerCloudChanges()
        }

        const savedDigimon = (pendingDigimonRef.current ||
          captureResult.digimon) as CapturedDigimon | null
        if (!savedDigimon) throw new Error('Captured Digimon data is missing.')
        updateCapturedDigimonCity(savedDigimon)
      } catch (error) {
        console.error('Could not save the captured Digimon.', error)
        setCaptureSaveError(
          error instanceof Error
            ? error.message
            : 'Não foi possível salvar a captura.'
        )
      } finally {
        setIsSavingCapture(false)
      }
    },
    [
      addCaptureRewards,
      addDigimon,
      finishCapture,
      flushPlayerCloudChanges,
      updateCapturedDigimonCity,
      isSavingCapture,
      lastCapturedDigimon,
      removeEncounter
    ]
  )

  const retryCaptureSave = useCallback(async () => {
    if (!pendingDigimonRef.current || isSavingCapture) return

    setIsSavingCapture(true)
    setCaptureSaveError(null)

    try {
      await flushPlayerCloudChanges()
      const savedDigimon = pendingDigimonRef.current
      if (!savedDigimon) throw new Error('Captured Digimon data is missing.')
      updateCapturedDigimonCity(savedDigimon)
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
  }, [flushPlayerCloudChanges, isSavingCapture, updateCapturedDigimonCity])

  const clearLastCapture = useCallback(() => {
    setLastCapturedDigimon(null)
    setLastCaptureRewards(EMPTY_CAPTURE_REWARDS)
    pendingDigimonRef.current = null
    pendingEncounterRef.current = null
  }, [])

  const handleCaptureFlashEnd = useCallback(() => {
    onClearEncounter()
    setCaptureFlashVisible(false)
  }, [onClearEncounter])

  return {
    lastCapturedDigimon,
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
