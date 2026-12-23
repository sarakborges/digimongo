import type { ReactNode } from 'react'

import { createPortal } from 'react-dom'

import './Modal.motion.css'
import './Modal.style.css'

type ModalProps = {
  label: string
  children: ReactNode
  className?: string
  descriptionId?: string
}

export function Modal({
  label,
  children,
  className,
  descriptionId
}: ModalProps) {
  return createPortal(
    <div
      className={['modal', className].filter(Boolean).join(' ')}
      role="presentation"
    >
      <section
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={label}
        aria-describedby={descriptionId}
      >
        {children}
      </section>
    </div>,
    document.body
  )
}
