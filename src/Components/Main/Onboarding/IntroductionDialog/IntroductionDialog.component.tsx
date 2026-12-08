import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { getTexts } from '../../../../Helpers/Language'
import { IntroductionDialogEnvironment } from '../IntroductionDialogEnvironment'
import { IntroductionDialogSpeaker } from '../IntroductionDialogSpeaker'

import './IntroductionDialog.style.css'

type IntroductionDialogProps = {
  onContinue: () => void
  speaker?: {
    name: string
    avatar?: string
  }
}

export const IntroductionDialog: FC<IntroductionDialogProps> = ({
  onContinue,
  speaker
}) => (
  <section className="introduction-dialog game-screen-surface">
    <IntroductionDialogEnvironment />
    <div className="introduction-dialog-panel">
      {speaker && <IntroductionDialogSpeaker {...speaker} />}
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
