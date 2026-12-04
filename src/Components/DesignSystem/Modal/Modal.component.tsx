import type { ReactNode } from 'react'

import './Modal.style.css'

type ModalProps = {
  label: string
  children: ReactNode
}

export function Modal({ label, children }: ModalProps) {
  return (
    <div className="modal" role="presentation">
      <section
        className="modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-label={label}
      >
        {children}
      </section>
    </div>
  )
}
