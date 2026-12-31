import { GameScene } from '@/Components/templates/GameScene'
import type { GameProps } from '@/Components/pages/Game/Game.type'

import { useGameController } from '@/Helpers/Systems/Game'

export function Game({ onLogout }: GameProps) {
  const controller = useGameController()

  return <GameScene controller={controller} onLogout={onLogout} />
}
