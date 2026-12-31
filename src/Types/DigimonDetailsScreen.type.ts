import type { CapturedDigimon } from './DigimonEncounter.type'
import type { DigimonDetailsAction } from './DigimonDetailsAction.type'

export type DigimonDetailsScreenSwipeDirection = -1 | 1

export type DigimonDetailsScreenProps = {
  pages: CapturedDigimon[]
  activeIndex: number
  onAction: (action: DigimonDetailsAction) => Promise<boolean>
}
