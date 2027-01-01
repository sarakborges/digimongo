import type { FC } from 'react'

import type { FirstVisitIntroductionModalProps } from './FirstVisitIntroductionModal.Type'

import { getTexts } from '@/Helpers/Language/Index'

import { Button } from '@/DesignSystem/Button/Index'
import { Modal } from '@/DesignSystem/Modal/Index'

import './FirstVisitIntroductionModal.Style.css'

export const FirstVisitIntroductionModal: FC<
  FirstVisitIntroductionModalProps
> = ({ title, description, onContinue }) => (
  <Modal
    label={title}
    descriptionId="first-visit-introduction-description"
    variant="first-visit"
  >
    <div className="first-visit-introduction-modal-content">
      <h2 data-slot="title" data-modal-slot="title">
        {title}
      </h2>
      <p
        id="first-visit-introduction-description"
        data-slot="description"
        data-modal-slot="description"
      >
        {description}
      </p>
      <Button fullWidth autoFocus type="button" onClick={onContinue}>
        {getTexts('GAME_INTRODUCTION_CONTINUE')}
      </Button>
    </div>
  </Modal>
)
