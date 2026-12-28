import type { CapturedDigimon } from '../../../Types'
import { getDigimonTrainingPanelData } from '../../Digimon/getDigimonTrainingPanelData.helper'
import { usePlayerCloudState } from '../PlayerCloud'

import { DIGIMON_SPECIES } from '../../../Constants/Digimon.constants'

export function useDigimonTrainingPanelData(digimon: CapturedDigimon) {
  const { data: profile } = usePlayerCloudState((state) => state.profile)

  return getDigimonTrainingPanelData({
    digimon,
    species: DIGIMON_SPECIES[digimon.speciesId],
    digitalEnergy: profile?.digitalEnergy ?? 0,
    speciesCodeCount: profile?.speciesCodes?.[digimon.speciesId] ?? 0
  })
}
