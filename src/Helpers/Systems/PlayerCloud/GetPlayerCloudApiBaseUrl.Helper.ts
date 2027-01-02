export function getPlayerCloudApiBaseUrl(): string {
  return (import.meta.env.VITE_ACCESS_POINTS_API_URL ?? '').replace(/\/+$/, '')
}
