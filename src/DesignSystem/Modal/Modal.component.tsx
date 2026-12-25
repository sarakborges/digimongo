import { useContext } from 'react'

import { createPortal } from 'react-dom'

import { ModalPortalTargetContext } from './ModalPortalTarget.context'
import type { ModalProps } from './Modal.type'

import './Modal.motion.css'
import './Modal.style.css'

export function Modal({
  label,
  children,
  className,
  descriptionId
}: ModalProps) {
  const portalTarget = useContext(ModalPortalTargetContext)

  if (portalTarget === null) return null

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
    portalTarget ?? document.body
  )
}
