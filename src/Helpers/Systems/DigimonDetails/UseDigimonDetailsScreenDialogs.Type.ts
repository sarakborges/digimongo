import type { CapturedDigimon } from '../../../Types'

export type UseDigimonDetailsScreenDialogsProps = {
  digimon: CapturedDigimon
  onRename: (digimonId: string, nickname: string) => Promise<boolean>
  onDecompose: () => Promise<boolean>
}

export type DigimonDetailsScreenDialogsState = {
  nicknameOpen: boolean
  decomposeOpen: boolean
  nickname: string
  setNickname: (value: string) => void
  openNickname: () => void
  cancelNickname: () => void
  saveNickname: () => Promise<void>
  retryNicknameSave: () => Promise<void>
  nicknameIsSaving: boolean
  nicknameHasError: boolean
  openDecompose: () => void
  cancelDecompose: () => void
  confirmDecompose: () => Promise<void>
  retryDecompose: () => Promise<void>
  decomposeIsSaving: boolean
  decomposeHasError: boolean
}
