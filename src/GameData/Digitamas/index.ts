import type { DigitamaDefinition } from '../../Types'

import digitamas from '../Catalogs/digitamas.json'

export type { DigitamaDefinition } from '../../Types'

export const DIGITAMA_CATALOG = digitamas as DigitamaDefinition[]

export const DIGITAMA_BY_ID = Object.fromEntries(
  DIGITAMA_CATALOG.map((digitama) => [digitama.id, digitama])
) as Record<string, DigitamaDefinition>
