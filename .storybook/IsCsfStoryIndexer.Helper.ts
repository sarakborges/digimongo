import type { Indexer } from 'storybook/internal/types'

export function isCsfStoryIndexer(indexer: Indexer) {
  return indexer.test.test(
    '/storybook-indexer-probe/StorybookIndexerProbe.stories.tsx'
  )
}
