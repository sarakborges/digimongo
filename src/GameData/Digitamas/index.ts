import digitamas from '../Catalogs/digitamas.json'
import type { DigitamaDefinition } from '../../Types'

export type { DigitamaDefinition } from '../../Types'

export const DIGITAMA_CATALOG = digitamas as DigitamaDefinition[]

export const DIGITAMA_BY_ID = Object.fromEntries(
  DIGITAMA_CATALOG.map((digitama) => [digitama.id, digitama])
) as Record<string, DigitamaDefinition>
