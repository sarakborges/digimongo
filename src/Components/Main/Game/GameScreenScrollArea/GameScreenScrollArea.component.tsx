import '@/Components/Main/Game/GameScreenScrollArea/GameScreenScrollArea.style.css'
import type { GameScreenScrollAreaProps } from '@/Components/Main/Game/GameScreenScrollArea/GameScreenScrollArea.type'

export function GameScreenScrollArea({
  children,
  ...attributes
}: GameScreenScrollAreaProps) {
  return (
    <div {...attributes} className="game-screen-scroll-area">
      {children}
    </div>
  )
}
