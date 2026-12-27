import type { FC } from 'react'

import { getTexts } from '@/Helpers/Language'

import { Button } from '@/DesignSystem/Button'

import { MainScreenBackdrop } from '@/Components/Main/MainScreenBackdrop'
import '@/Components/Main/Onboarding/IntroductionDialog/IntroductionDialog.style.css'
import type { IntroductionDialogProps } from '@/Components/Main/Onboarding/IntroductionDialog/IntroductionDialog.type'
import { IntroductionDialogEnvironment } from '@/Components/Main/Onboarding/IntroductionDialogEnvironment'
import { IntroductionDialogSpeaker } from '@/Components/Main/Onboarding/IntroductionDialogSpeaker'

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
      <Button type="button" variant="dialog-action" onClick={onContinue}>
        {getTexts('ONBOARDING_CONTINUE')}
      </Button>
    </div>
  </section>
)
