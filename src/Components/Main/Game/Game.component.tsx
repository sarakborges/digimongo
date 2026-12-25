import { GameScene } from './GameScene'
import type { GameProps } from './Game.type'

import { useGameController } from '../../../Helpers/Systems/Game'

import './Game.style.css'
import './GameSharedStyles'

export function Game({ onLogout }: GameProps) {
  const controller = useGameController()

  return <GameScene controller={controller} onLogout={onLogout} />
}
