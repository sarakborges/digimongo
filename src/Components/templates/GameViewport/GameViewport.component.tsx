import { useEffect, useState } from 'react'

import { ModalPortalTargetContext } from '@/DesignSystem/Modal/ModalPortalTarget.context'

import '@/Components/templates/GameViewport/GameViewport.style.css'
import type { GameViewportProps } from '@/Components/templates/GameViewport/GameViewport.type'

const GAME_VIEWPORT_WIDTH = 360
const GAME_VIEWPORT_HEIGHT = 640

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
          transform: `translate(var(--game-viewport-center-offset)) scale(${scale})`
        }}
      >
        <ModalPortalTargetContext.Provider value={portalTarget}>
          {children}
        </ModalPortalTargetContext.Provider>
      </div>
    </div>
  )
}
