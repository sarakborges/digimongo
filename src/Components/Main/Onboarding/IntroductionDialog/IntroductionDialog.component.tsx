import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { MainScreenBackdrop } from '../../MainScreenBackdrop'
import { IntroductionDialogEnvironment } from '../IntroductionDialogEnvironment'
import { IntroductionDialogSpeaker } from '../IntroductionDialogSpeaker'
import type { IntroductionDialogProps } from './IntroductionDialog.type'

import { getTexts } from '../../../../Helpers/Language'

import './IntroductionDialog.style.css'

export const IntroductionDialog: FC<IntroductionDialogProps> = ({
  onContinue,
  speaker
}) => (
  <section className="introduction-dialog">
    <MainScreenBackdrop pattern="scanlines" />
    <IntroductionDialogEnvironment />
    <div className="introduction-dialog-panel">
      {speaker && <IntroductionDialogSpeaker {...speaker} />}
      <p className="introduction-dialog-text">
        {getTexts('ONBOARDING_DIALOG_STATUS')}
      </p>
      <Button
        type="button"
        variant="ghost"
        data-control="introduction-continue"
        onClick={onContinue}
      >
        {getTexts('ONBOARDING_CONTINUE')}
      </Button>
    </div>
  </section>
)
