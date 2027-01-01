import type { FC } from 'react'

import { getTexts } from '@/Helpers/Language'

import { Button } from '@/DesignSystem/Button'
import { Modal } from '@/DesignSystem/Modal/Index'

import '@/Components/organisms/FirstVisitIntroductionModal/FirstVisitIntroductionModal.style.css'
import type { FirstVisitIntroductionModalProps } from '@/Components/organisms/FirstVisitIntroductionModal/FirstVisitIntroductionModal.type'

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
