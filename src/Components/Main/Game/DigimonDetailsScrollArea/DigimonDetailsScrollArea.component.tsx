import type { ReactNode } from 'react'

import { GameScreenScrollArea } from '../GameScreenScrollArea'

import './DigimonDetailsScrollArea.style.css'

type DigimonDetailsScrollAreaProps = {
  children: ReactNode
}

export function DigimonDetailsScrollArea({
  children
}: DigimonDetailsScrollAreaProps) {
  return (
    <GameScreenScrollArea
      className="digimon-details-screen-scroll"
      gutter="medium"
    >
      {children}
    </GameScreenScrollArea>
  )
}
