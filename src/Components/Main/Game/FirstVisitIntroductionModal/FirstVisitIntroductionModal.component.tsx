import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { getTexts } from '../../../../Helpers/Language'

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
  <div className="first-visit-introduction-modal" role="dialog" aria-modal="true">
    <div className="first-visit-introduction-modal-content">
      <h2>{title}</h2>
      <p>{description}</p>
      <Button type="button" onClick={onContinue}>
        {getTexts('GAME_INTRODUCTION_CONTINUE')}
      </Button>
    </div>
  </div>
)
