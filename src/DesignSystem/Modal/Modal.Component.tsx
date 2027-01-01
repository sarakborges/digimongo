import { useContext } from 'react'

import { createPortal } from 'react-dom'

import '@/DesignSystem/Modal/Modal.Motion.css'
import '@/DesignSystem/Modal/Modal.Style.css'
import type { ModalProps } from '@/DesignSystem/Modal/Modal.Type'
import { ModalPortalTargetContext } from '@/DesignSystem/Modal/ModalPortalTarget.Context'

export function Modal({
  label,
  children,
  variant,
  descriptionId
}: ModalProps) {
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
