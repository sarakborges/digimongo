import type { CapturedDigimon } from '@/Types/Index'

import type { DigimonDecomposeDialogState } from './UseDigimonDecomposeDialog.Type'

export type UseDigimonDetailsScreenDialogsProps = {
  digimon: CapturedDigimon
  onRename: (digimonId: string, nickname: string) => Promise<boolean>
  onDecompose: () => Promise<boolean>
}

export type DigimonDetailsScreenDialogsState = {
  nicknameOpen: boolean
  nickname: string
  setNickname: (value: string) => void
  openNickname: () => void
  cancelNickname: () => void
  saveNickname: () => Promise<void>
  retryNicknameSave: () => Promise<void>
  nicknameIsSaving: boolean
  nicknameHasError: boolean
} & DigimonDecomposeDialogState
