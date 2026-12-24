export type DigimonAttacksTableRow = {
  id: string
  name: string
  element: string
  damage: string
  cooldown: string
  ariaLabel: string
}

export type DigimonAttacksTableProps = {
  ariaLabel: string
  rows: DigimonAttacksTableRow[]
  title?: string
  variant: 'details' | 'reference'
  scrollable?: boolean
}
