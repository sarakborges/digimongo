import type { DigimonDetailsAction } from './DigimonDetailsAction.type'

export type DigimonDetailsScreenSwipeDirection = -1 | 1

export type DigimonDetailsScreenProps = {
  onAction: (action: DigimonDetailsAction) => Promise<boolean>
}
