import { GameScene } from '@/Components/templates/GameScene'
import type { GameProps } from '@/Components/pages/Game/Game.type'


export function Game({ onLogout }: GameProps) {
  return <GameScene onLogout={onLogout} />
}
