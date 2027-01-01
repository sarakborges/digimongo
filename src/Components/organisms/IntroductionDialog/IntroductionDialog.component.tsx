import type { FC } from 'react'

import { getTexts } from '@/Helpers/Language'

import { Button } from '@/DesignSystem/Button'

import { ScreenBackdrop } from '@/Components/atoms/ScreenBackdrop/Index'
import '@/Components/organisms/IntroductionDialog/IntroductionDialog.style.css'
import type { IntroductionDialogProps } from '@/Components/organisms/IntroductionDialog/IntroductionDialog.type'
import { IntroductionDialogEnvironment } from '@/Components/atoms/IntroductionDialogEnvironment/Index'
import { IntroductionDialogSpeaker } from '@/Components/molecules/IntroductionDialogSpeaker/Index'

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
