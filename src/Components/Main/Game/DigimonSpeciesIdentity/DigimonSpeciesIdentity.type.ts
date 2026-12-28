export type DigimonSpeciesIdentityProps = {
  displayName: string
  speciesImage?: string
  speciesName?: string
  attribute: string
  attributeImage?: string
  fields: string[]
  onRequestRename?: () => void
  visualProgress?: number
}
