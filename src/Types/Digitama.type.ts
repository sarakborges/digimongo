export type DigitamaHatchingChance = {
  speciesId: string
  weight: number
}

export type DigitamaDefinition = {
  id: string
  name: string
  fieldId: string
  sortOrder: number
  hatchingChance: DigitamaHatchingChance[]
}

export type PlayerDigitama = {
  id: string
  digitamaId?: string
  foundAt: number
}
