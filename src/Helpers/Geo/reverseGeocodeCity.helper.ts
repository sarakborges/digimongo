import type { Coordinates } from '../../Types'

type PhotonFeature = {
  properties?: {
    city?: string
    county?: string
    district?: string
    locality?: string
    name?: string
  }
}

type PhotonResponse = {
  features?: PhotonFeature[]
}

const CITY_LOOKUP_CACHE = new Map<string, Promise<string | undefined>>()

type ReverseGeocodeCoordinates = Pick<Coordinates, 'latitude' | 'longitude'>

export function reverseGeocodeCity(
  coordinates: ReverseGeocodeCoordinates
): Promise<string | undefined> {
  const cacheKey = [
    coordinates.latitude.toFixed(2),
    coordinates.longitude.toFixed(2)
  ].join(':')
  const cachedLookup = CITY_LOOKUP_CACHE.get(cacheKey)

  if (cachedLookup) {
    return cachedLookup
  }

  const parameters = new URLSearchParams({
    lat: String(coordinates.latitude),
    lon: String(coordinates.longitude),
    lang: 'pt',
    limit: '10'
  })

  const lookup = fetch(
    'https://photon.komoot.io/reverse?' + parameters.toString()
  )
    .then(async (response) => {
      if (!response.ok) {
        return undefined
      }

      const result = (await response.json()) as PhotonResponse
      const feature = result.features?.find(
        (item) =>
          item.properties?.city ||
          item.properties?.locality ||
          item.properties?.district ||
          item.properties?.county ||
          item.properties?.name
      )
      const properties = feature?.properties

      return (
        properties?.city ??
        properties?.locality ??
        properties?.district ??
        properties?.county ??
        properties?.name
      )
    })
    .then((city) => {
      if (!city) {
        CITY_LOOKUP_CACHE.delete(cacheKey)
      }

      return city
    })
    .catch(() => {
      CITY_LOOKUP_CACHE.delete(cacheKey)
      return undefined
    })

  CITY_LOOKUP_CACHE.set(cacheKey, lookup)

  return lookup
}
