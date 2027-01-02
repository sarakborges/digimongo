import { DIGITAMA_DA } from './DigitamaDA.Digitama'
import { DIGITAMA_DR } from './DigitamaDR.Digitama'
import { DIGITAMA_DS } from './DigitamaDS.Digitama'
import { DIGITAMA_JT } from './DigitamaJT.Digitama'
import { DIGITAMA_ME } from './DigitamaME.Digitama'
import { DIGITAMA_NSO } from './DigitamaNSO.Digitama'
import { DIGITAMA_NSP } from './DigitamaNSP.Digitama'
import { DIGITAMA_VB } from './DigitamaVB.Digitama'
import { DIGITAMA_WG } from './DigitamaWG.Digitama'

import type { DigitamaDefinition } from '@/Types/Index'

export { DIGITAMA_DA } from './DigitamaDA.Digitama'
export { DIGITAMA_DR } from './DigitamaDR.Digitama'
export { DIGITAMA_DS } from './DigitamaDS.Digitama'
export { DIGITAMA_JT } from './DigitamaJT.Digitama'
export { DIGITAMA_ME } from './DigitamaME.Digitama'
export { DIGITAMA_NSO } from './DigitamaNSO.Digitama'
export { DIGITAMA_NSP } from './DigitamaNSP.Digitama'
export { DIGITAMA_VB } from './DigitamaVB.Digitama'
export { DIGITAMA_WG } from './DigitamaWG.Digitama'

export const DIGITAMA_CATALOG: DigitamaDefinition[] = [
  DIGITAMA_DA,
  DIGITAMA_DR,
  DIGITAMA_DS,
  DIGITAMA_JT,
  DIGITAMA_ME,
  DIGITAMA_NSO,
  DIGITAMA_NSP,
  DIGITAMA_VB,
  DIGITAMA_WG
]

export const DIGITAMA_BY_ID = Object.fromEntries(
  DIGITAMA_CATALOG.map((digitama) => [digitama.id, digitama])
) as Record<string, DigitamaDefinition>
