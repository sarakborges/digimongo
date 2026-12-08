import { DigimonDecomposeModal } from '../DigimonDecomposeModal'
import { DigimonNicknameModal } from '../DigimonNicknameModal'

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
      <DigimonNicknameModal
        open={nicknameOpen}
        displayName={displayName}
        nickname={nickname}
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
