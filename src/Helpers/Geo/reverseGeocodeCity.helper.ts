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
const LOCATION_PROPERTIES = ['city', 'locality', 'district', 'county'] as const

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

  for (const property of LOCATION_PROPERTIES) {
    parameters.append('layer', property)
  }

  const lookup = fetch(
    'https://photon.komoot.io/reverse?' + parameters.toString()
  )
    .then(async (response) => {
      if (!response.ok) {
        return undefined
      }

      const result = (await response.json()) as PhotonResponse
      const features = result.features ?? []

      for (const property of LOCATION_PROPERTIES) {
        const feature = features.find(
          (item) => item.properties?.[property]
        )
        const value = feature?.properties?.[property]

        if (value) {
          return value
        }
      }

      const namedFeature = features.find((item) => item.properties?.name)

      return namedFeature?.properties?.name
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
