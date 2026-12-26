import type { SpawnInstance } from '../../../Types'

import { isSpawnInstance } from './isSpawnInstance.helper'

export function parseWorldSpawnSnapshot(value: unknown): SpawnInstance[] {
  return Array.isArray(value) ? value.filter(isSpawnInstance) : []
}
