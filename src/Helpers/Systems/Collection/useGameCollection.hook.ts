import { useCallback, useMemo, useState } from 'react'

import type { CapturedDigimon } from '../../../Types'
import { getDigimonTrainingCost } from '../../Digimon'

import { DIGIMON_TRAINING_LEVEL_STEP } from '../../../Constants/Progression.constants'

type UseGameCollectionProps = {
  collection: CapturedDigimon[]
  updateDigimonLevel: (digimonId: string, level: number) => boolean
  updateDigimonNickname: (digimonId: string, nickname: string) => boolean
  removeDigimon: (digimonId: string) => boolean
  addSpeciesCode: (speciesId: string) => boolean
  spendTrainingResources: (
    speciesId: string,
    cost: { digitalEnergy: number; speciesCode: number }
  ) => boolean
  openDetails: (destination: 'map' | 'collection') => void
  onAfterDecompose: () => void
}

export function useGameCollection({
  collection,
  updateDigimonLevel,
  updateDigimonNickname,
  removeDigimon,
  addSpeciesCode,
  spendTrainingResources,
  openDetails,
  onAfterDecompose
}: UseGameCollectionProps) {
  const [selectedDigimonId, setSelectedDigimonId] = useState<string | null>(
    null
  )
  const [visibleDigimonIds, setVisibleDigimonIds] = useState<string[]>([])

  const selectedDigimon = useMemo(
    () => collection.find((digimon) => digimon.id === selectedDigimonId),
    [collection, selectedDigimonId]
  )
  const selectedIndex = visibleDigimonIds.indexOf(selectedDigimonId ?? '')
  const previousDigimonId =
    selectedIndex > 0 ? visibleDigimonIds[selectedIndex - 1] : null
  const nextDigimonId =
    selectedIndex >= 0 && selectedIndex < visibleDigimonIds.length - 1
      ? visibleDigimonIds[selectedIndex + 1]
      : null
  const previousDigimon = collection.find(
    (digimon) => digimon.id === previousDigimonId
  )
  const nextDigimon = collection.find((digimon) => digimon.id === nextDigimonId)

  const handleVisibleIdsChange = useCallback((ids: string[]) => {
    setVisibleDigimonIds((currentIds) =>
      currentIds.length === ids.length &&
      currentIds.every((id, index) => i...[truncated]