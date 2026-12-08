import { FaCheck, FaXmark } from 'react-icons/fa6'

import { Button } from '../../../../DesignSystem/Button'
import { Modal } from '../../../../DesignSystem/Modal'
import { getTexts } from '../../../../Helpers/Language'

import './DigimonDecomposeModal.style.css'

type DigimonDecomposeModalProps = {
  open: boolean
  displayName: string
  onCancel: () => void
  onConfirm: () => void
}

export function DigimonDecomposeModal({
  open,
  displayName,
  onCancel,
  onConfirm
}: DigimonDecomposeModalProps) {
  if (!open) return null

  return (
    <Modal
      label={getTexts('GAME_DETAILS_DECOMPOSE_CONFIRMATION_TITLE', {
        '{{NAME}}': displayName
      })}
    >
      <div className="digimon-details-screen-decompose-modal">
        <h2 className="digimon-details-screen-nickname-modal-title">
          {getTexts('GAME_DETAILS_DECOMPOSE_CONFIRMATION_TITLE', {
            '{{NAME}}': displayName
          })}
        </h2>
        <p className="digimon-details-screen-decompose-modal-description">
          {getTexts('GAME_DETAILS_DECOMPOSE_CONFIRMATION_DESCRIPTION')}
        </p>
        <div className="digimon-details-screen-decompose-modal-actions">
          <Button
            type="button"
            variant="secondary"
            className="game-control-button"
            aria-label={getTexts('GAME_DETAILS_CANCEL_DECOMPOSE_LABEL', {
              '{{NAME}}': displayName
            })}
            title={getTexts('GAME_DETAILS_CANCEL_DECOMPOSE_LABEL', {
              '{{NAME}}': displayName
            })}
            onClick={onCancel}
          >
            <FaXmark aria-hidden="true" />
          </Button>
          <Button
            type="button"
            className="game-control-button"
            aria-label={getTexts('GAME_DETAILS_CONFIRM_DECOMPOSE_LABEL', {
              '{{NAME}}': displayName
            })}
            title={getTexts('GAME_DETAILS_CONFIRM_DECOMPOSE_LABEL', {
              '{{NAME}}': displayName
            })}
            onClick={onConfirm}
          >
            <FaCheck aria-hidden="true" />
          </Button>
        </div>
      </div>
    </Modal>
  )
}
