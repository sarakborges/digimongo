export const ACCESS_POINTS_API_BASE_URL = (
  import.meta.env.VITE_ACCESS_POINTS_API_URL ?? ''
)
  .trim()
  .replace(/\/+$/, '')

export const ACCESS_POINT_S2_LEVEL = 17
export const ACCESS_POINT_MAX_GAMEPLAY_SPEED_METERS_PER_SECOND = 3
export const ACCESS_POINT_VISIBILITY_REFRESH_METERS = 15

export const ACCESS_POINT_CACHE_DATABASE_NAME = 'digimongo-access-points'
export const ACCESS_POINT_CACHE_DATABASE_VERSION = 1
export const ACCESS_POINT_CACHE_CELLS_STORE = 'cells'
export const ACCESS_POINT_CACHE_METADATA_STORE = 'metadata'
