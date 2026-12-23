import { createContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'

import './GameViewport.style.css'

const GAME_VIEWPORT_WIDTH = 360
const GAME_VIEWPORT_HEIGHT = 640

export const GameViewportPortalContext = createContext<
  HTMLDivElement | null | undefined
>(undefined)

type GameViewportProps = {
  children: ReactNode
}

function getGameViewportScale() {
  return Math.min(
    window.innerWidth / GAME_VIEWPORT_WIDTH,
    window.innerHeight / GAME_VIEWPORT_HEIGHT
  )
}

export function GameViewport({ children }: GameViewportProps) {
  const [scale, setScale] = useState(getGameViewportScale)
  const [portalTarget, setPortalTarget] = useState<HTMLDivElement | null>(null)

  useEffect(() => {
    const updateScale = () => setScale(getGameViewportScale())

    window.addEventListener('resize', updateScale)
    window.addEventListener('orientationchange', updateScale)

    return () => {
      window.removeEventListener('resize', updateScale)
      window.removeEventListener('orientationchange', updateScale)
    }
  }, [])

  return (
    <div className="game-viewport">
      <div
        ref={setPortalTarget}
        className="game-viewport-stage"
        style={{
          transform: `translate(-50%, -50%) scale(${scale})`
        }}
      >
        <GameViewportPortalContext.Provider value={portalTarget}>
          {children}
        </GameViewportPortalContext.Provider>
      </div>
    </div>
  )
}
