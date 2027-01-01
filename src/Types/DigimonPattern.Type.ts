export type DigimonPatternRequirementType =
  | 'digitalEnergy'
  | 'fieldCode'
  | 'attributeCode'
  | 'speciesCode'
  | 'item'

export type DigimonPatternRequirement = {
  type: DigimonPatternRequirementType
  resourceId: string
  percentage: number
  amountPerUnit: number
  mandatory?: boolean
}

export type DigimonPattern = {
  id: string
  sourceSpeciesId: string
  targetSpeciesId: string
  requirements: DigimonPatternRequirement[]
}

export type DigimonEvolutionResources = {
  digitalEnergy: number
  fieldCodes: Record<string, number>
  attributeCodes: Record<string, number>
  speciesCodes: Record<string, number>
  items?: Record<string, number>
}

export type DigimonEvolutionSelection = {
  type: DigimonPatternRequirementType
  resourceId: string
  quantity: number
}
