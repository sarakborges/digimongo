import type { Indexer } from 'storybook/internal/types'

import { isCsfStoryIndexer } from './IsCsfStoryIndexer.Helper'

export async function getStoryIndexers(
  existingIndexers: Indexer[]
): Promise<Indexer[]> {
  const csfIndexer = existingIndexers.find(isCsfStoryIndexer)

  if (!csfIndexer) {
    throw new Error('Storybook CSF indexer could not be found.')
  }

  return [
    ...existingIndexers,
    {
      test: /\.Stories\.[cm]?[jt]sx?$/,
      createIndex: csfIndexer.createIndex
    }
  ]
}
