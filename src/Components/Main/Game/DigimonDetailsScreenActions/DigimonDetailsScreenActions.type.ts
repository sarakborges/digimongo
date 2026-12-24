import type { DigimonDetailsScreenDialogsState } from '../../../../Helpers/Systems/DigimonDetails'

export type DigimonDetailsScreenActionsProps = {
  displayName: string
  onDecompose: () => void
  dialogs: DigimonDetailsScreenDialogsState
}
