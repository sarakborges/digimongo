import type { CapturedDigimon } from '@/Types/Index'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.Constants'

import { getDigimonTrainingPanelData } from '@/Helpers/Digimon/GetDigimonTrainingPanelData.Helper'
import { usePlayerCloudState } from '@/Helpers/Systems/PlayerCloud/Index'

export function useDigimonTrainingPanelData(digimon: CapturedDigimon) {
  const { data: profile } = usePlayerCloudState((state) => state.profile)

  return getDigimonTrainingPanelData({
    digimon,
    species: DIGIMON_SPECIES[digimon.speciesId],
    digitalEnergy: profile?.digitalEnergy ?? 0,
    speciesCodeCount: profile?.speciesCodes?.[digimon.speciesId] ?? 0
  })
}
