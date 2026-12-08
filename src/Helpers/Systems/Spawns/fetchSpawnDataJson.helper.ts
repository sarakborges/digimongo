import { SPAWN_DATA_DIRECTORY } from '../../../Constants/SpawnData.constants'

export async function fetchSpawnDataJson(fileName: string): Promise<unknown> {
  if (!/^[a-z0-9-]+\.(json|geojson)$/i.test(fileName)) {
    throw new Error(`Invalid spawn data filename: ${fileName}`)
  }

  const response = await fetch(`${SPAWN_DATA_DIRECTORY}${fileName}`)

  if (!response.ok) {
    throw new Error(
      `Could not load spawn data file "${fileName}" (HTTP ${response.status}).`
    )
  }

  return response.json() as Promise<unknown>
}
