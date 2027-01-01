import type { SortDirection } from '@/Types/Index'

import { getTexts } from '@/Helpers/Language/Index'

export function getSortDirectionLabel(direction: SortDirection) {
  return getTexts(
    direction === 'ascending'
      ? 'GAME_COLLECTION_SORT_ASCENDING'
      : 'GAME_COLLECTION_SORT_DESCENDING'
  )
}
