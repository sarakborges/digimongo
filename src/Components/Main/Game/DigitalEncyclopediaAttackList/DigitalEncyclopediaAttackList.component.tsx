import type { DigimonAttack } from '../../../../Types'
import { DigimonDetailsAttacks } from '../DigimonDetailsAttacks'

type DigitalEncyclopediaAttackListProps = {
  attacks: DigimonAttack[]
}

export function DigitalEncyclopediaAttackList({
  attacks
}: DigitalEncyclopediaAttackListProps) {
  return (
    <DigimonDetailsAttacks
      attacks={attacks.map((attack) => ({ label: attack.id, attack }))}
    />
  )
}
