import { DIGIMON_STAGE_ORDER } from '../../../Constants/Digimon.constants'
import type { DigimonStage } from '../../../Types'

export function getDigimonStageIndex(stage: DigimonStage | undefined) {
  if (!stage) return DIGIMON_STAGE_ORDER.length

  return DIGIMON_STAGE_ORDER.indexOf(stage)
}
