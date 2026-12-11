import { useEffect, useState } from 'react'

import { GameScene } from './GameScene'
import { useGameController } from '../../../Helpers/Systems/Game'

import './Game.style.css'
import './GameSharedStyles'

type GameProps = {
  onLogout: () => void
}

export function Game({ onLogout }: GameProps) {
  const [gameStageScale, setGameStageScale] = useState(() =>
    Math.min(window.innerWidth / 360, window.innerHeight / 640)
  )
  const controller = useGameController()

  useEffect(() => {
    const updateGameStageScale = () => {
      setGameStageScale(
        Math.min(window.innerWidth / 360, window.innerHeight / 640)
      )
    }

    window.addEventListener('resize', updateGameStageScale)
    window.addEventListener('orientationchange', updateGameStageScale)

    return () => {
      window.removeEventListener('resize', updateGameStageScale)
      window.removeEventListener('orientationchange', updateGameStageScale)
    }
  }, [])

  return (
    <GameScene
      controller={controller}
      gameStageScale={gameStageScale}
      onLogout={onLogout}
    />
  )
}
