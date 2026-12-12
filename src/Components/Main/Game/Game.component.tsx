import { GameScene } from './GameScene'
import { useGameController } from '../../../Helpers/Systems/Game'

import './Game.style.css'
import './GameSharedStyles'

type GameProps = {
  onLogout: () => void
}

export function Game({ onLogout }: GameProps) {
  const controller = useGameController()

  return <GameScene controller={controller} onLogout={onLogout} />
}
