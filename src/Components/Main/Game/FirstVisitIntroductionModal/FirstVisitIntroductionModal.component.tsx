import type { FC } from 'react'

import { getTexts } from '../../../../Helpers/Language'
import { Button } from '../../../../DesignSystem/Button'

import './FirstVisitIntroductionModal.style.css'

type FirstVisitIntroductionModalProps = {
  title: string
  description: string
  onContinue: () => void
}

export const FirstVisitIntroductionModal: FC<FirstVisitIntroductionModalProps> = ({
  title,
  description,
  onContinue
}) => (
  <div
    className="first-visit-introduction-modal"
    role="dialog"
    aria-modal="true"
    aria-labelledby="first-visit-introduction-title"
    aria-describedby="first-visit-introduction-description"
  >
    <div className="first-visit-introduction-modal-content">
      <h2 id="first-visit-introduction-title">{title}</h2>
      <p id="first-visit-introduction-description">{description}</p>
      <Button autoFocus type="button" onClick={onContinue}>
        {getTexts('GAME_INTRODUCTION_CONTINUE')}
      </Button>
    </div>
  </div>
)
