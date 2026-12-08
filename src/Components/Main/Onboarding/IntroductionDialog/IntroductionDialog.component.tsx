import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { FaUser } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './IntroductionDialog.style.css'

type IntroductionDialogSpeaker = {
  name: string
  avatar?: string
}

type IntroductionDialogProps = {
  onContinue: () => void
  speaker?: IntroductionDialogSpeaker
}

export const IntroductionDialog: FC<IntroductionDialogProps> = ({
  onContinue,
  speaker
}) => (
  <section className="introduction-dialog game-screen-surface">
    <div className="introduction-dialog-environment" aria-hidden="true">
      <span className="introduction-dialog-signal introduction-dialog-signal-first" />
      <span className="introduction-dialog-signal introduction-dialog-signal-second" />
      <span className="introduction-dialog-signal introduction-dialog-signal-third" />
    </div>

    <div className="introduction-dialog-panel">
      {speaker && (
        <div className="introduction-dialog-speaker">
          <span className="introduction-dialog-avatar">
            {speaker.avatar ? (
              <img src={speaker.avatar} alt="" draggable={false} />
            ) : (
              <FaUser aria-hidden="true" />
            )}
          </span>
          <span className="introduction-dialog-speaker-name">
            {speaker.name}
          </span>
        </div>
      )}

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
