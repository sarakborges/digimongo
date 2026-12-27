import { type FC, useEffect } from 'react'

import type { GameToastItemProps } from '@/Components/Main/Game/GameToastItem/GameToastItem.type'

import '@/Components/Main/Game/GameToastItem/GameToastItem.style.css'

export const GameToastItem: FC<GameToastItemProps> = ({ toast, onDismiss }) => {
  useEffect(() => {
    const timeout = window.setTimeout(() => onDismiss(toast.id), 3600)

    return () => window.clearTimeout(timeout)
  }, [toast.id, onDismiss])

  return (
    <div className="game-toast" role="status">
      {toast.message}
    </div>
  )
}
