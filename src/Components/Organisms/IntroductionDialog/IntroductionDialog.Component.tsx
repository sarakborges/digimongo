import type { FC } from 'react'

import type { IntroductionDialogProps } from './IntroductionDialog.Type'

import { getTexts } from '@/Helpers/Language/Index'

import { Button } from '@/DesignSystem/Button/Index'

import { IntroductionDialogEnvironment } from '@/Components/Atoms/IntroductionDialogEnvironment/Index'
import { ScreenBackdrop } from '@/Components/Atoms/ScreenBackdrop/Index'
import { IntroductionDialogSpeaker } from '@/Components/Molecules/IntroductionDialogSpeaker/Index'

import './IntroductionDialog.Style.css'

export const IntroductionDialog: FC<IntroductionDialogProps> = ({
  onContinue,
  speaker
}) => (
  <section className="introduction-dialog">
    <ScreenBackdrop pattern="scanlines" />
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
