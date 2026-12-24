export type DigimonDetailsHeroProps = {
  displayName: string
  cp: number | null
  levelProgress: number
  speciesImage?: string
  speciesName?: string
  attribute: string
  attributeImage?: string
  fields: string[]
  showProgress?: boolean
  onRequestRename?: () => void
}
