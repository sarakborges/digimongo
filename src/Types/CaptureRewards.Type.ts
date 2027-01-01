export type FieldCodeReward = {
  field: string
  quantity: number
}

export type AttributeCodeReward = {
  attribute: string
  quantity: number
}

export type CaptureRewards = {
  digitalEnergy: number
  speciesCode: number
  fieldCodes: FieldCodeReward[]
  attributeCodes: AttributeCodeReward[]
  codeFragments: number
  patternDiscovered: boolean
  experience: number
  firstSpeciesBonus: number
  dailyBonus: number
  noErrorsBonus: number
}
