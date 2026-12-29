import type { CapturedDigimon } from './DigimonEncounter.type'
import type { DigimonDetailsAction } from './DigimonDetailsAction.type'
import type { DigimonDetailsNavigationTarget } from './DigimonDetailsNavigationTarget.type'

export type DigimonDetailsScreenSwipeDirection = -1 | 1

export type DigimonDetailsScreenProps = {
  pages: CapturedDigimon[]
  activeIndex: number
  onNavigate: (target: DigimonDetailsNavigationTarget) => void
  onAction: (action: DigimonDetailsAction) => Promise<boolean>
}
