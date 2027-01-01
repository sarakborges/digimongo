import type { Coordinates } from '@/Types/Index'

export async function getNominatimCity(
  coordinates: Pick<Coordinates, 'latitude' | 'longitude'>,
  language: string
): Promise<string | undefined> {
  const parameters = new URLSearchParams({
    lat: String(coordinates.latitude),
    lon: String(coordinates.longitude),
    format: 'jsonv2',
    addressdetails: '1',
    zoom: '10',
    'accept-language': language
  })
  const url =
    'https://nominatim.openstreetmap.org/reverse?' + parameters.toString()
  const response = await fetch(url)

  if (!response.ok) {
    return undefined
  }

  const result = (await response.json()) as {
    address?: {
      city?: string
      municipality?: string
      town?: string
    }
  }
  const address = result.address

  return address?.city ?? address?.municipality ?? address?.town
}
