import type { FC } from 'react'

import { Button } from '@/DesignSystem/Button'
import { Modal } from '@/DesignSystem/Modal'
import type { FirstVisitIntroductionModalProps } from '@/Components/Main/Game/FirstVisitIntroductionModal/FirstVisitIntroductionModal.type'

import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/FirstVisitIntroductionModal/FirstVisitIntroductionModal.style.css'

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
