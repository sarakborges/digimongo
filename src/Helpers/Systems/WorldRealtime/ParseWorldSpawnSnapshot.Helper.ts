import { isSpawnInstance } from './IsSpawnInstance.Helper'

import type { SpawnInstance } from '@/Types/Index'

export function parseWorldSpawnSnapshot(value: unknown): SpawnInstance[] {
  return Array.isArray(value) ? value.filter(isSpawnInstance) : []
}
