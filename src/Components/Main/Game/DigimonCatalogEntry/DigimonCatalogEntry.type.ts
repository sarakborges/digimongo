export type DigimonCatalogEntryProps = {
  layout: 'list' | 'grid'
  artworkSrc?: string
  name: string
  metadata?: string
  metadataPosition?: 'above-artwork' | 'below-name'
  variant?: 'default' | 'collection'
  ariaLabel: string
  onSelect: () => void
}
