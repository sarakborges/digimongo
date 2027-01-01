import type { SpawnPoolEntry } from './SpawnPoolEntry.Type'

export type SpawnPool = {
  id: string
  version: number
  entries: SpawnPoolEntry[]
}
