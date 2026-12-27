import '@/Components/Main/Game/GameListGroup/GameListGroup.style.css'
import type { GameListGroupProps } from '@/Components/Main/Game/GameListGroup/GameListGroup.type'

export function GameListGroup({ label, children }: GameListGroupProps) {
  return (
    <section className="game-list-group" aria-label={label}>
      {label && <h2 className="game-list-group-title">{label}</h2>}
      {children}
    </section>
  )
}
