import type { CSSProperties, TransitionEventHandler } from 'react'

import type { useInventoryScreen } from '../../../../Helpers/Systems/Inventory/useInventoryScreen.hook'

export type InventoryScreenTabsProps = {
  screen: ReturnType<typeof useInventoryScreen>
  pageStyle: CSSProperties
  interactionState?: 'dragging' | 'settling'
  onTransitionEnd: TransitionEventHandler<HTMLDivElement>
}
