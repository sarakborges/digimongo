import type { PlayerInventoryItem } from '@/Types/Index'

import type { PlayerInventoryStatus } from '@/Helpers/Systems/PlayerCloud/PlayerCloudState.Type'

export type UsePlayerInventoryState = {
  items: PlayerInventoryItem[]
  status: PlayerInventoryStatus
}
