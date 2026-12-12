import type { Coordinates } from '../../Types'

type PhotonResponse = {
  features?: {
    properties?: {
      city?: string
    }
  }[]
}

type NominatimResponse = {
  address?: {
    city?: string
    municipality?: string
    town?: string
  }
}

const CITY_LOOKUP_CACHE = new Map<string, Promise<string | undefined>>()

type ReverseGeocodeCoordinates = Pick<Coordinates, 'latitude' | 'longitude'>

async function getPhotonCity(
  coordinates: ReverseGeocodeCoordinates,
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

  const result = (await response.json()) as PhotonResponse

  return result.features?.[0]?.properties?.city
}

async function getNominatimCity(
  coordinates: ReverseGeocodeCoordinates,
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

  const result = (await response.json()) as NominatimResponse
  const address = result.address

  return address?.city ?? address?.municipality ?? address?.town
}

export function reverseGeocodeCity(
  coordinates: ReverseGeocodeCoordinates,
  language: string
): Promise<string | undefined> {
  const cacheKey = [
    coordinates.latitude.toFixed(2),
    coordinates.longitude.toFixed(2),
    language
  ].join(':')
  const cachedLookup = CITY_LOOKUP_CACHE.get(cacheKey)

  if (cachedLookup) {
    return cachedLookup
  }

  const lookup = getPhotonCity(coordinates, language)
    .catch(() => undefined)
    .then((city) => city ?? getNominatimCity(coordinates, language))
    .catch(() => undefined)
    .then((city) => {
      if (!city) {
        CITY_LOOKUP_CACHE.delete(cacheKey)
      }

      return city
    })

  CITY_LOOKUP_CACHE.set(cacheKey, lookup)

  return lookup
}
