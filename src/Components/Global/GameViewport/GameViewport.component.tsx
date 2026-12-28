import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'

import { ModalPortalTargetContext } from '@/DesignSystem/Modal/ModalPortalTarget.context'

import '@/Components/Global/GameViewport/GameViewport.style.css'
import type { GameViewportProps } from '@/Components/Global/GameViewport/GameViewport.type'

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
  const [viewportSize, setViewportSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  })
  const [portalTarget, setPortalTarget] = useState<HTMLDivElement | null>(null)

  useEffect(() => {
    const updateViewport = () => {
      setScale(getGameViewportScale())
      setViewportSize({
        width: window.innerWidth,
        height: window.innerHeight
      })
    }

    window.addEventListener('resize', updateViewport)
    window.addEventListener('orientationchange', updateViewport)

    return () => {
      window.removeEventListener('resize', updateViewport)
      window.removeEventListener('orientationchange', updateViewport)
    }
  }, [])

  return (
    <div
      className="game-viewport"
      style={
        {
          '--window-viewport-width': `${viewportSize.width}px`,
          '--window-viewport-height': `${viewportSize.height}px`
        } as CSSProperties
      }
    >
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
