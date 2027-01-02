import { type FC, useEffect } from 'react'

import type { ToastItemProps } from './ToastItem.Type'

import './ToastItem.Style.css'

export const ToastItem: FC<ToastItemProps> = ({ toast, onDismiss }) => {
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
