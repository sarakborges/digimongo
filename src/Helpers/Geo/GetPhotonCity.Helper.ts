import type { Coordinates } from '@/Types/Index'

export async function getPhotonCity(
  coordinates: Pick<Coordinates, 'latitude' | 'longitude'>,
  language: string
): Promise<string | undefined> {
  const parameters = new URLSearchParams({
    lat: String(coordinates.latitude),
    lon: String(coordinates.longitude),
    lang: language,
    limit: '1',
    layer: 'city'
  })
  const url = 'https://photon.komoot.io/reverse?' + parameters.toString()
  const response = await fetch(url)

  if (!response.ok) {
    return undefined
  }

  const result = (await response.json()) as {
    features?: {
      properties?: {
        city?: string
      }
    }[]
  }

  return result.features?.[0]?.properties?.city
}
