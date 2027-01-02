import { getTexts } from '@/Helpers/Language/Index'

export function getDigimonCollectionEmptyState(collectionCount: number) {
  const hasNoResults = collectionCount > 0

  return {
    title: getTexts(
      hasNoResults
        ? 'GAME_COLLECTION_NO_RESULTS_TITLE'
        : 'GAME_COLLECTION_NO_DIGIMONS_TITLE'
    ),
    description: getTexts(
      hasNoResults
        ? 'GAME_COLLECTION_NO_RESULTS_DESCRIPTION'
        : 'GAME_COLLECTION_NO_DIGIMONS_DESCRIPTION'
    ),
    state: hasNoResults ? ('no-results' as const) : ('empty' as const)
  }
}
