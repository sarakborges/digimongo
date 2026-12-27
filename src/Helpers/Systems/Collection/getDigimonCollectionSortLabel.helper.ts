import type { DigimonCollectionSortMethod } from '../../../Types'
import { getTexts } from '../../Language'

export function getDigimonCollectionSortLabel(
  method: DigimonCollectionSortMethod
) {
  switch (method) {
    case 'recent':
      return getTexts('GAME_COLLECTION_SORT_RECENT')
    case 'name':
      return getTexts('GAME_COLLECTION_SORT_NAME')
    case 'stage':
      return getTexts('GAME_COLLECTION_SORT_STAGE')
    case 'cp':
      return getTexts('GAME_COLLECTION_SORT_CP')
  }
}
