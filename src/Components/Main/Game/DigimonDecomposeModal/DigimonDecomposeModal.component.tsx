import { Button } from '../../../../DesignSystem/Button'
import { Modal } from '../../../../DesignSystem/Modal'
import type { DigimonDecomposeModalProps } from './DigimonDecomposeModal.type'
import { FaCheck, FaXmark } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './DigimonDecomposeModal.style.css'

export function DigimonDecomposeModal({
  open,
  displayName,
  onCancel,
  onConfirm,
  operationFeedback,
  isSaving = false,
  hasError = false
}: DigimonDecomposeModalProps) {
  if (!open) return null

  return (
    <Modal
      label={getTexts('GAME_DETAILS_DECOMPOSE_CONFIRMATION_TITLE', {
        '{{NAME}}': displayName
      })}
    >
      <div className="digimon-details-screen-decompose-modal">
        <h2
          className="digimon-details-screen-nickname-modal-title"
          data-modal-slot="title"
        >
          {getTexts('GAME_DETAILS_DECOMPOSE_CONFIRMATION_TITLE', {
            '{{NAME}}': displayName
          })}
        </h2>
        <p
          className="digimon-details-screen-decompose-modal-description"
          data-modal-slot="description"
        >
          {getTexts('GAME_DETAILS_DECOMPOSE_CONFIRMATION_DESCRIPTION')}
        </p>
        {operationFeedback}
        <div className="digimon-details-screen-decompose-modal-actions">
          <Button
            type="button"
            variant="secondary"
            size="control"
            aria-label={getTexts('GAME_DETAILS_CANCEL_DECOMPOSE_LABEL', {
              '{{NAME}}': displayName
            })}
            title={getTexts('GAME_DETAILS_CANCEL_DECOMPOSE_LABEL', {
              '{{NAME}}': displayName
            })}
            onClick={onCancel}
            disabled={isSaving}
          >
            <FaXmark aria-hidden="true" />
          </Button>
          {!hasError && (
            <Button
              type="button"
              size="control"
              aria-label={getTexts('GAME_DETAILS_CONFIRM_DECOMPOSE_LABEL', {
                '{{NAME}}': displayName
              })}
              title={getTexts('GAME_DETAILS_CONFIRM_DECOMPOSE_LABEL', {
                '{{NAME}}': displayName
              })}
              onClick={onConfirm}
              disabled={isSaving}
            >
              <FaCheck aria-hidden="true" />
            </Button>
          )}
        </div>
      </div>
    </Modal>
  )
}
