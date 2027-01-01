import { useContext } from 'react'

import type { ModalProps } from './Modal.Type'
import { ModalPortalTargetContext } from './ModalPortalTarget.Context'
import { createPortal } from 'react-dom'

import './Modal.Motion.css'
import './Modal.Style.css'

export function Modal({ label, children, variant, descriptionId }: ModalProps) {
  const portalTarget = useContext(ModalPortalTargetContext)

  if (portalTarget === null) return null

  return createPortal(
    <div className="modal" data-variant={variant} role="presentation">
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
