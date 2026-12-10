import type { AccessPointFeatureCollection } from '../../Types/AccessPointFeature.type'

export async function fetchAccessPointCells(
  apiBaseUrl: string,
  cellIds: string[]
): Promise<AccessPointFeatureCollection> {
  const url = new URL('/api/access-points/cells', apiBaseUrl)
  url.searchParams.set('cellIds', cellIds.join(','))

  const response = await fetch(url, {
    headers: { Accept: 'application/geo+json, application/json' }
  })

  if (!response.ok) {
    throw new Error(
      `Access Point cell request failed with HTTP ${response.status}.`
    )
  }

  const collection: AccessPointFeatureCollection = await response.json()

  if (
    collection.type !== 'FeatureCollection' ||
    !Array.isArray(collection.features)
  ) {
    throw new Error(
      'The Access Point API returned an invalid FeatureCollection.'
    )
  }

  return collection
}
