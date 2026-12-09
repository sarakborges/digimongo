import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { Modal } from '../../../../DesignSystem/Modal'

import { getTexts } from '../../../../Helpers/Language'

import './FirstVisitIntroductionModal.style.css'

type FirstVisitIntroductionModalProps = {
  title: string
  description: string
  onContinue: () => void
}

export const FirstVisitIntroductionModal: FC<
  FirstVisitIntroductionModalProps
> = ({ title, description, onContinue }) => (
  <Modal
    label={title}
    descriptionId="first-visit-introduction-description"
    className="first-visit-introduction-modal"
  >
    <div className="first-visit-introduction-modal-content">
      <h2>{title}</h2>
      <p id="first-visit-introduction-description">{description}</p>
      <Button autoFocus type="button" onClick={onContinue}>
        {getTexts('GAME_INTRODUCTION_CONTINUE')}
      </Button>
    </div>
  </Modal>
)
