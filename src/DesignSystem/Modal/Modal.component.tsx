import { useContext } from 'react'

import { createPortal } from 'react-dom'

import { GameViewportPortalContext } from '../../Components/Global/GameViewport'
import type { ModalProps } from './Modal.type'

import './Modal.motion.css'
import './Modal.style.css'

export function Modal({
  label,
  children,
  className,
  descriptionId
}: ModalProps) {
  const viewportPortalTarget = useContext(GameViewportPortalContext)

  if (viewportPortalTarget === null) return null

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
    viewportPortalTarget ?? document.body
  )
}
