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
  ariaLabel: string
  title?: string
}
