import { useState } from 'react'

import type { CapturedDigimon } from '../../../Types'

type UseDigimonDetailsScreenDialogsProps = {
  digimon: CapturedDigimon
  onRename: (digimonId: string, nickname: string) => Promise<boolean>
  onDecompose: () => Promise<boolean>
}

export function useDigimonDetailsScreenDialogs({
  digimon,
  onRename,
  onDecompose
}: UseDigimonDetailsScreenDialogsProps) {
  const [nicknameOpen, setNicknameOpen] = useState(false)
  const [decomposeOpen, setDecomposeOpen] = useState(false)
  const [nickname, setNickname] = useState(digimon.nickname ?? '')

  const openNickname = () => {
    setNickname(digimon.nickname ?? '')
    setNicknameOpen(true)
  }
  const cancelNickname = () => {
    setNickname(digimon.nickname ?? '')
    setNicknameOpen(false)
  }
  const saveNickname = () => {
    onRename(digimon.id, nickname)
    setNicknameOpen(false)
  }
  const confirmDecompose = () => {
    setDecomposeOpen(false)
    onDecompose()
  }

  return {
    nicknameOpen,
    decomposeOpen,
    nickname,
    setNickname,
    openNickname,
    cancelNickname,
    saveNickname,
    openDecompose: () => setDecomposeOpen(true),
    cancelDecompose: () => setDecomposeOpen(false),
    confirmDecompose
  }
}
