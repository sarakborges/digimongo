import type { CSSProperties, TransitionEventHandler } from 'react'

import type { SwipeInteractionState } from '../../../../Types'

import type { useInventoryScreen } from '../../../../Helpers/Systems/Inventory/useInventoryScreen.hook'

export type InventoryScreenTabsProps = {
  screen: ReturnType<typeof useInventoryScreen>
  pageStyle: CSSProperties
  interactionState?: SwipeInteractionState
  targetIndex?: number
  onTransitionEnd: TransitionEventHandler<HTMLDivElement>
}
