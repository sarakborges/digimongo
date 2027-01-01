export async function fetchAccessPointDatabaseVersion(
  apiBaseUrl: string
): Promise<string> {
  const response = await fetch(
    new URL('/api/access-points/version', apiBaseUrl),
    { headers: { Accept: 'application/json' }, cache: 'no-store' }
  )

  if (!response.ok) {
    throw new Error(
      `Access Point version request failed with HTTP ${response.status}.`
    )
  }

  const payload: { databaseVersion?: number | string } = await response.json()
  const version = String(payload.databaseVersion ?? '')

  if (!/^\d+$/.test(version)) {
    throw new Error(
      'The Access Point API returned an invalid database version.'
    )
  }

  return version
}
