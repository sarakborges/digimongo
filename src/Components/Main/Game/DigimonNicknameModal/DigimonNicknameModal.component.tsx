import { Button } from '../../../../DesignSystem/Button'
import { Input } from '../../../../DesignSystem/Input'
import { Modal } from '../../../../DesignSystem/Modal'
import { FaCheck, FaXmark } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './DigimonNicknameModal.style.css'

type DigimonNicknameModalProps = {
  open: boolean
  displayName: string
  nickname: string
  onChange: (value: string) => void
  onCancel: () => void
  onSave: () => void
}

export function DigimonNicknameModal({
  open,
  displayName,
  nickname,
  onChange,
  onCancel,
  onSave
}: DigimonNicknameModalProps) {
  if (!open) return null

  return (
    <Modal
      label={getTexts('GAME_DETAILS_RENAME_LABEL', {
        '{{NAME}}': displayName
      })}
    >
      <form
        className="digimon-details-screen-nickname-modal"
        onSubmit={(event) => {
          event.preventDefault()
          onSave()
        }}
      >
        <h2 className="digimon-details-screen-nickname-modal-title">
          {getTexts('GAME_DETAILS_RENAME_LABEL', {
            '{{NAME}}': displayName
          })}
        </h2>
        <div className="digimon-details-screen-nickname-modal-controls">
          <Input
            id="digimon-nickname-edit"
            label={getTexts('GAME_DETAILS_NICKNAME_LABEL')}
            value={nickname}
            maxLength={24}
            autoComplete="off"
            autoFocus
            onChange={(event) => onChange(event.target.value)}
          />
          <div className="digimon-details-screen-nickname-modal-actions">
            <Button
              type="button"
              variant="secondary"
              className="game-control-button"
              aria-label={getTexts('GAME_DETAILS_CANCEL_NICKNAME_LABEL')}
              title={getTexts('GAME_DETAILS_CANCEL_NICKNAME_LABEL')}
              onClick={onCancel}
            >
              <FaXmark aria-hidden="true" />
            </Button>
            <Button
              type="submit"
              className="game-control-button"
              aria-label={getTexts('GAME_DETAILS_SAVE_NICKNAME_LABEL')}
              title={getTexts('GAME_DETAILS_SAVE_NICKNAME_LABEL')}
            >
              <FaCheck aria-hidden="true" />
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  )
}
