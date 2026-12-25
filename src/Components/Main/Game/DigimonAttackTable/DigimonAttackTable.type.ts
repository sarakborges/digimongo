export type DigimonAttackTableRow = {
  id: string
  name: string
  element: string
  damage: string
  cooldown: string
  ariaLabel: string
}

export type DigimonAttackTableProps = {
  rows: DigimonAttackTableRow[]
  variant: 'details' | 'reference'
  ariaLabel: string
  title?: string
}
