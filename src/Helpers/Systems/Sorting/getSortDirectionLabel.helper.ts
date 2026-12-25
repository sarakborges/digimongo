import type { SortDirection } from '../../../Types'
import { getTexts } from '../../Language'

export function getSortDirectionLabel(direction: SortDirection) {
  return getTexts(
    direction === 'ascending'
      ? 'GAME_COLLECTION_SORT_ASCENDING'
      : 'GAME_COLLECTION_SORT_DESCENDING'
  )
}
