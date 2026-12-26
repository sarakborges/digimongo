import { GameScene } from './GameScene'
import type { GameProps } from './Game.type'

import { useGameController } from '../../../Helpers/Systems/Game'

export function Game({ onLogout }: GameProps) {
  const controller = useGameController()

  return <GameScene controller={controller} onLogout={onLogout} />
}
