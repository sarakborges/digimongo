import type { SpawnPoolEntry } from './SpawnPoolEntry.type'

export type SpawnPool = {
  id: string
  version: number
  entries: SpawnPoolEntry[]
}
