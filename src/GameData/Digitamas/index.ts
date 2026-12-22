import digitamas from '../Catalogs/digitamas.json'

export type DigitamaDefinition = {
  id: string
  name: string
  fieldId: string
  sortOrder: number
}

export const DIGITAMA_CATALOG = digitamas as DigitamaDefinition[]

export const DIGITAMA_BY_ID = Object.fromEntries(
  DIGITAMA_CATALOG.map((digitama) => [digitama.id, digitama])
) as Record<string, DigitamaDefinition>
