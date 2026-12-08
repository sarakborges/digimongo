import { useState } from 'react'

import { getTexts } from '../../../../Helpers/Language'
import type { DigimonDetailsScreenProps } from '../../../../Types'
import { DigimonDecomposeModal } from '../DigimonDecomposeModal'
import { DigimonNicknameModal } from '../DigimonNicknameModal'

type DigimonDetailsScreenDialogsProps = Pick<
  DigimonDetailsScreenProps,
  'digimon' | 'onDecompose' | 'onRename'
> & {
  displayName: string
}

export function DigimonDetailsScreenDialogs({
  digimon,
  displayName,
  onDecompose,
  onRename
}: DigimonDetailsScreenDialogsProps) {
  const [nicknameOpen, setNicknameOpen] = useState(false)
  const [decomposeOpen, setDecomposeOpen] = useState(false)
  const [nicknameDraft, setNicknameDraft] = useState(digimon.nickname ?? '')

  const openNickname = () => {
    setNicknameDraft(digimon.nickname ?? '')
    setNicknameOpen(true)
  }
  const cancelNickname = () => {
    setNicknameDraft(digimon.nickname ?? '')
    setNicknameOpen(false)
  }
  const saveNickname = () => {
    onRename(digimon.id, nicknameDraft)
    setNicknameOpen(false)
  }
  const confirmDecompose = () => {
    setDecomposeOpen(false)
    onDecompose()
  }

  return (
    <>
      <DigimonNicknameModal
        open={nicknameOpen}
        displayName={displayName}
        nickname={nicknameDraft}
        onChange={setNicknameDraft}
        onCancel={cancelNickname}
        onSave={saveNickname}
      />
      <DigimonDecomposeModal
        open={decomposeOpen}
        displayName={displayName}
        onCancel={() => setDecomposeOpen(false)}
        onConfirm={confirmDecompose}
      />
    </>
  )
}
