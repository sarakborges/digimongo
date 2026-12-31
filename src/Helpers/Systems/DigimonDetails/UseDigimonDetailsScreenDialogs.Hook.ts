import { useState } from 'react'

import type { CapturedDigimon } from '../../../Types'
import { useAsyncOperation } from '../AsyncOperation/Index'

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
  const nicknameOperation = useAsyncOperation()
  const decomposeOperation = useAsyncOperation()

  const openNickname = () => {
    nicknameOperation.reset()
    setNickname(digimon.nickname ?? '')
    setNicknameOpen(true)
  }

  const cancelNickname = () => {
    nicknameOperation.reset()
    setNickname(digimon.nickname ?? '')
    setNicknameOpen(false)
  }

  const handleNicknameChange = (value: string) => {
    nicknameOperation.reset()
    setNickname(value)
  }

  const saveNickname = async () => {
    const succeeded = await nicknameOperation.run(() =>
      onRename(digimon.id, nickname)
    )

    if (succeeded) setNicknameOpen(false)
  }

  const retryNicknameSave = async () => {
    const succeeded = await nicknameOperation.retry()

    if (succeeded) setNicknameOpen(false)
  }

  const openDecompose = () => {
    decomposeOperation.reset()
    setDecomposeOpen(true)
  }

  const cancelDecompose = () => {
    decomposeOperation.reset()
    setDecomposeOpen(false)
  }

  const confirmDecompose = async () => {
    const succeeded = await decomposeOperation.run(onDecompose)

    if (succeeded) setDecomposeOpen(false)
  }

  const retryDecompose = async () => {
    const succeeded = await decomposeOperation.retry()

    if (succeeded) setDecomposeOpen(false)
  }

  return {
    nicknameOpen,
    decomposeOpen,
    nickname,
    setNickname: handleNicknameChange,
    openNickname,
    cancelNickname,
    saveNickname,
    retryNicknameSave,
    nicknameIsSaving: nicknameOperation.isRunning,
    nicknameHasError: nicknameOperation.hasError,
    openDecompose,
    cancelDecompose,
    confirmDecompose,
    retryDecompose,
    decomposeIsSaving: decomposeOperation.isRunning,
    decomposeHasError: decomposeOperation.hasError
  }
}

export type DigimonDetailsScreenDialogsState = ReturnType<
  typeof useDigimonDetailsScreenDialogs
>
