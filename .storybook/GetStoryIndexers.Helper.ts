import type { Indexer } from 'storybook/internal/types'

export async function getStoryIndexers(
  existingIndexers: Indexer[]
): Promise<Indexer[]> {
  let csfIndexer: Indexer | undefined

  for (const indexer of existingIndexers) {
    if (
      indexer.test.test(
        '/storybook-indexer-probe/StorybookIndexerProbe.stories.tsx'
      )
    ) {
      csfIndexer = indexer
      break
    }
  }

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
