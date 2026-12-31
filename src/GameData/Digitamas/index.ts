import type { DigitamaDefinition } from '@/Types'

import { DIGITAMA_DA } from './digitama-da.digitama'
import { DIGITAMA_DR } from './digitama-dr.digitama'
import { DIGITAMA_DS } from './digitama-ds.digitama'
import { DIGITAMA_JT } from './digitama-jt.digitama'
import { DIGITAMA_ME } from './digitama-me.digitama'
import { DIGITAMA_NSO } from './digitama-nso.digitama'
import { DIGITAMA_NSP } from './digitama-nsp.digitama'
import { DIGITAMA_VB } from './digitama-vb.digitama'
import { DIGITAMA_WG } from './digitama-wg.digitama'

export { DIGITAMA_DA } from './digitama-da.digitama'
export { DIGITAMA_DR } from './digitama-dr.digitama'
export { DIGITAMA_DS } from './digitama-ds.digitama'
export { DIGITAMA_JT } from './digitama-jt.digitama'
export { DIGITAMA_ME } from './digitama-me.digitama'
export { DIGITAMA_NSO } from './digitama-nso.digitama'
export { DIGITAMA_NSP } from './digitama-nsp.digitama'
export { DIGITAMA_VB } from './digitama-vb.digitama'
export { DIGITAMA_WG } from './digitama-wg.digitama'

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
