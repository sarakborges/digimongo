import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'

import { getTexts } from '../../../../Helpers/Language'

import './IntroductionDialog.style.css'

type IntroductionDialogProps = {
  onContinue: () => void
}

export const IntroductionDialog: FC<IntroductionDialogProps> = ({
  onContinue
}) => (
  <section className="introduction-dialog">
    <div className="introduction-dialog-environment" aria-hidden="true">
      <span className="introduction-dialog-signal introduction-dialog-signal-first" />
      <span className="introduction-dialog-signal introduction-dialog-signal-second" />
      <span className="introduction-dialog-signal introduction-dialog-signal-third" />
    </div>

    <div className="introduction-dialog-panel">
      <p className="introduction-dialog-text">
        {getTexts('ONBOARDING_DIALOG_STATUS')}
      </p>

      <Button
        type="button"
        className="introduction-dialog-continue"
        onClick={onContinue}
      >
        {getTexts('ONBOARDING_CONTINUE')}
      </Button>
    </div>
  </section>
)
