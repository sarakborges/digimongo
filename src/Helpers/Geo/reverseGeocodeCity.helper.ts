const CITY_LOOKUP_CACHE = new Map<string, Promise<string | undefined>>()

export function reverseGeocodeCity(
  coordinates: { latitude: number; longitude: number },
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

  const lookup = import('./getPhotonCity.helper')
    .then(({ getPhotonCity }) => getPhotonCity(coordinates, language))
    .catch(() => undefined)
    .then(
      (city) =>
        city ??
        import('./getNominatimCity.helper').then(({ getNominatimCity }) =>
          getNominatimCity(coordinates, language)
        )
    )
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
