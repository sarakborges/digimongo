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

type LocationProperty = 'city' | 'locality' | 'district' | 'county'

const CITY_LOOKUP_CACHE = new Map<string, Promise<string | undefined>>()

type ReverseGeocodeCoordinates = Pick<Coordinates, 'latitude' | 'longitude'>

function getFeatureLocation(
  features: PhotonFeature[],
  property: LocationProperty
) {
  const feature = features.find((item) => item.properties?.[property])

  return feature?.properties?.[property]
}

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

  parameters.append('layer', 'locality')
  parameters.append('layer', 'city')
  parameters.append('layer', 'district')
  parameters.append('layer', 'county')

  const lookup = fetch(
    'https://photon.komoot.io/reverse?' + parameters.toString()
  )
    .then(async (response) => {
      if (!response.ok) {
        return undefined
      }

      const result = (await response.json()) as PhotonResponse
      const features = result.features ?? []
      const city = getFeatureLocation(features, 'city')
      const locality = getFeatureLocation(features, 'locality')
      const district = getFeatureLocation(features, 'district')
      const county = getFeatureLocation(features, 'county')
      const namedFeature = features.find((item) => item.properties?.name)

      return (
        city ??
        locality ??
        district ??
        county ??
        namedFeature?.properties?.name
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
