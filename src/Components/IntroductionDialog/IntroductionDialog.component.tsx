import type { FC } from 'react'

import { Button } from '../DesignSystem/Button'

import './IntroductionDialog.style.css'

type IntroductionDialogProps = {
  onContinue: () => void
}

export const IntroductionDialog: FC<IntroductionDialogProps> = ({ onContinue }) => (
  <section className="introduction-dialog">
    <div className="introduction-dialog__environment" aria-hidden="true">
      <span className="introduction-dialog__signal introduction-dialog__signal--first" />
      <span className="introduction-dialog__signal introduction-dialog__signal--second" />
      <span className="introduction-dialog__signal introduction-dialog__signal--third" />
    </div>

    <div className="introduction-dialog__panel">
      <p className="introduction-dialog__text">DIALOG IN PROGRESS</p>

      <Button
        type="button"
        className="introduction-dialog__continue"
        onClick={onContinue}
      >
        CONTINUE
      </Button>
    </div>
  </section>
)
