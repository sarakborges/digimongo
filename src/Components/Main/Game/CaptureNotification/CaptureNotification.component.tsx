import { useEffect, type FC } from 'react'

import type { CapturedDigimon } from '../../../../Types'

import './CaptureNotification.style.css'

type CaptureNotificationProps = {
  digimon: CapturedDigimon
  collectionCount: number
  persisted: boolean
  onDismiss: () => void
}

export const CaptureNotification: FC<CaptureNotificationProps> = ({
  digimon,
  collectionCount,
  persisted,
  onDismiss
}) => {
  useEffect(() => {
    const timeout = window.setTimeout(onDismiss, 3600)

    return () => window.clearTimeout(timeout)
  }, [onDismiss])

  return (
    <aside className="capture-notification" role="status" aria-live="polite">
      <strong className="capture-notification-title">DATA CAUGHT!</strong>
      <span className="capture-notification-name">{digimon.name}</span>
      <span className="capture-notification-collection">
        {persisted
          ? `Saved to collection · ${collectionCount}`
          : 'Saved for this session only'}
      </span>
    </aside>
  )
}
