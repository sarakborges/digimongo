import type { SortDirection } from '@/Types/Index'

import { getTexts } from '@/Helpers/Language/Index'

export function getSortDirectionLabel(direction: SortDirection) {
  return getTexts(
    direction === 'ascending'
      ? 'UI_SORT_DIRECTION_ASCENDING'
      : 'UI_SORT_DIRECTION_DESCENDING'
  )
}
