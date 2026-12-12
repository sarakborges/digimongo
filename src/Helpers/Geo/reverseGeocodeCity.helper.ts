import type { Coordinates } from '../../Types'

type PhotonFeature = {
  properties?: {
    city?: string
    name?: string
  }
}

type PhotonResponse = {
  features?: PhotonFeature[]
}

type NominatimResponse = {
  address?: {
    city?: string
    municipality?: string
    town?: string
    village?: string
  }
}

const CITY_LOOKUP_CACHE = new Map<string, Promise<string | undefined>>()

type ReverseGeocodeCoordinates = Pick<Coordinates, 'latitude' | 'longitude'>

async function getPhotonCity(
  coordinates: ReverseGeocodeCoordinates
): Promise<string | undefined> {
  const parameters = new URLSearchParams({
    lat: String(coordinates.latitude),
    lon: String(coordinates.longitude),
    lang: 'pt',
    limit: '5',
    layer: 'city'
  })
  const response = await fetch(
    'https://photon.komoot.io/reverse?' + parameters.toString()
  )

  if (!response.ok) {
    return undefined
  }

  const result = (await response.json()) as PhotonResponse
  const cityFeature = result.features?.find(
    (feature) =>
      feature.properties?.city || feature.properties?.name
  )

  return cityFeature?.properties?.city ?? cityFeature?.properties?.name
}

async function getNominatimCity(
  coordinates: ReverseGeocodeCoordinates
): Promise<string | undefined> {
  const parameters = new URLSearchParams({
    lat: String(coordinates.latitude),
    lon: String(coordinates.longitude),
    format: 'jsonv2',
    addressdetails: '1',
    zoom: '10',
    'accept-language': 'pt-BR'
  })
  const response = await fetch(
    'https://nominatim.openstreetmap.org/reverse?' + parameters.toString()
  )

  if (!response.ok) {
    return undefined
  }

  const result = (await response.json()) as NominatimResponse
  const address = result.address

  return (
    address?.city ??
    address?.municipality ??
    address?.town ??
    address?.village
  )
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

  const lookup = getPhotonCity(coordinates)
    .catch(() => undefined)
    .then((city) => city ?? getNominatimCity(coordinates))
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
