import type { GameScreenScrollAreaProps } from '@/Components/Main/Game/GameScreenScrollArea/GameScreenScrollArea.type'

import '@/Components/Main/Game/GameScreenScrollArea/GameScreenScrollArea.style.css'

export function GameScreenScrollArea({ children, ...attributes }: GameScreenScrollAreaProps) {
  return (
    <div {...attributes} className="game-screen-scroll-area">
      {children}
    </div>
  )
}
