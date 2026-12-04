import { useEffect, type FC } from 'react'

import type { CapturedDigimon } from '../../Types'

import './CaptureNotification.style.css'

type CaptureNotificationProps = {
  digimon: CapturedDigimon
  collectionCount: number
  onDismiss: () => void
}

export const CaptureNotification: FC<CaptureNotificationProps> = ({
  digimon,
  collectionCount,
  onDismiss
}) => {
  useEffect(() => {
    const timeout = window.setTimeout(onDismiss, 3600)

    return () => window.clearTimeout(timeout)
  }, [onDismiss])

  return (
    <aside className="capture-notification" role="status" aria-live="polite">
      <strong className="capture-notification__title">DATA CAUGHT!</strong>
      <span className="capture-notification__name">{digimon.name}</span>
      <span className="capture-notification__collection">
        Added to collection · {collectionCount}
      </span>
    </aside>
  )
}
