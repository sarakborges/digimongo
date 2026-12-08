import { type FC, useEffect } from 'react'

import type { GameToast } from '../../../../Types'

import './GameToastItem.style.css'

type GameToastItemProps = {
  toast: GameToast
  onDismiss: (toastId: number) => void
}

export const GameToastItem: FC<GameToastItemProps> = ({
  toast,
  onDismiss
}) => {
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
