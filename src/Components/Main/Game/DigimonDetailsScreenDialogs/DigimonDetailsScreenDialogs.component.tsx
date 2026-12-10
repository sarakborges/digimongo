import { DigimonDecomposeModal } from '../DigimonDecomposeModal'
import { NameEditModal } from '../NameEditModal'

import { getTexts } from '../../../../Helpers/Language'

type DigimonDetailsScreenDialogsProps = {
  displayName: string
  nicknameOpen: boolean
  decomposeOpen: boolean
  nickname: string
  onNicknameChange: (value: string) => void
  onNicknameCancel: () => void
  onNicknameSave: () => void
  onDecomposeCancel: () => void
  onDecomposeConfirm: () => void
}

export function DigimonDetailsScreenDialogs({
  displayName,
  nicknameOpen,
  decomposeOpen,
  nickname,
  onNicknameChange,
  onNicknameCancel,
  onNicknameSave,
  onDecomposeCancel,
  onDecomposeConfirm
}: DigimonDetailsScreenDialogsProps) {
  return (
    <>
      <NameEditModal
        open={nicknameOpen}
        title={getTexts('GAME_DETAILS_RENAME_LABEL', {
          '{{NAME}}': displayName
        })}
        inputId="digimon-nickname-edit"
        inputLabel={getTexts('GAME_DETAILS_NICKNAME_LABEL')}
        value={nickname}
        saveLabel={getTexts('GAME_DETAILS_SAVE_NICKNAME_LABEL')}
        cancelLabel={getTexts('GAME_DETAILS_CANCEL_NICKNAME_LABEL')}
        maxLength={24}
        onChange={onNicknameChange}
        onCancel={onNicknameCancel}
        onSave={onNicknameSave}
      />
      <DigimonDecomposeModal
        open={decomposeOpen}
        displayName={displayName}
        onCancel={onDecomposeCancel}
        onConfirm={onDecomposeConfirm}
      />
    </>
  )
}
