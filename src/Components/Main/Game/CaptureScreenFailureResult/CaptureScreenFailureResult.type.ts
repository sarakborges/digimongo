import type { RefObject } from 'react'

export type CaptureScreenFailureResultProps = {
  resultRef: RefObject<HTMLDivElement | null>
  messageRef: RefObject<HTMLDivElement | null>
  actionRef: RefObject<HTMLDivElement | null>
  isSavingDismissal: boolean
  dismissSaveError: boolean
  onRetryDismissal: () => void
  onExit: () => void
}
