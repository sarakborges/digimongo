import { GameScene } from '@/Components/Main/Game/GameScene'
import type { GameProps } from '@/Components/Main/Game/Game.type'

import { useGameController } from '@/Helpers/Systems/Game'

export function Game({ onLogout }: GameProps) {
  const controller = useGameController()

  return <GameScene controller={controller} onLogout={onLogout} />
}
