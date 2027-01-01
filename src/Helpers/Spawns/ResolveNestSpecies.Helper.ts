import { createSeededRandom } from './CreateSeededRandom.Helper'
import { selectWeightedSpawnSpecies } from './SelectWeightedSpawnSpecies.Helper'

import type { SpawnPool } from '@/Types/Index'

type ResolveNestSpeciesOptions = {
  nestId: string
  pool: SpawnPool
  migrationStartsAt: number
}

export function resolveNestSpecies({
  nestId,
  pool,
  migrationStartsAt
}: ResolveNestSpeciesOptions): string | null {
  if (!nestId.trim() || !pool.id.trim()) {
    throw new Error('Nests and migration pools must have IDs.')
  }

  if (!Number.isInteger(pool.version) || pool.version < 1) {
    throw new RangeError('Nest pool versions must be positive integers.')
  }

  if (!Number.isFinite(migrationStartsAt)) {
    throw new RangeError('Nest migration start must be a finite timestamp.')
  }

  const seed = JSON.stringify({
    nestId,
    migrationStartsAt,
    pool: [pool.id, pool.version]
  })

  return selectWeightedSpawnSpecies(pool.entries, createSeededRandom(seed))
}
