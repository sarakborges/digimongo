import { type FC, useEffect } from 'react'

import '@/Components/molecules/ToastItem/ToastItem.style.css'
import type { ToastItemProps } from '@/Components/molecules/ToastItem/ToastItem.type'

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
