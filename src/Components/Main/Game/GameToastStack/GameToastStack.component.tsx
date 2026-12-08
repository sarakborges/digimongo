import { type FC, useEffect } from 'react'

import { getTexts } from '../../../../Helpers/Language'

import './GameToastStack.style.css'

type GameToast = {
  id: number
  message: string
}

type GameToastStackProps = {
  toasts: GameToast[]
  onDismiss: (toastId: number) => void
}

type GameToastItemProps = {
  toast: GameToast
  onDismiss: (toastId: number) => void
}

const GameToastItem: FC<GameToastItemProps> = ({ toast, onDismiss }) => {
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

export const GameToastStack: FC<GameToastStackProps> = ({
  toasts,
  onDismiss
}) => (
  <div
    className="game-toast-stack"
    aria-label={getTexts('GAME_TOASTS_LABEL')}
    aria-live="polite"
    aria-relevant="additions"
  >
    {toasts.map((toast) => (
      <GameToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
    ))}
  </div>
)
