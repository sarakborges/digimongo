import { useState } from 'react'

import type {
  DigimonDetailsScreenDialogsState,
  UseDigimonDetailsScreenDialogsProps
} from './UseDigimonDetailsScreenDialogs.Type'
import { useDigimonDecomposeDialog } from './UseDigimonDecomposeDialog.Hook'

import { useAsyncOperation } from '@/Helpers/Systems/AsyncOperation/Index'

export function useDigimonDetailsScreenDialogs({
  digimon,
  onRename,
  onDecompose
}: UseDigimonDetailsScreenDialogsProps): DigimonDetailsScreenDialogsState {
  const [nicknameOpen, setNicknameOpen] = useState(false)
  const [nickname, setNickname] = useState(digimon.nickname ?? '')
  const nicknameOperation = useAsyncOperation()
  const decompose = useDigimonDecomposeDialog(onDecompose)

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

  return {
    nicknameOpen,
    nickname,
    setNickname: handleNicknameChange,
    openNickname,
    cancelNickname,
    saveNickname,
    retryNicknameSave,
    nicknameIsSaving: nicknameOperation.isRunning,
    nicknameHasError: nicknameOperation.hasError,
    ...decompose
  }
}
