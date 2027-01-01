import type {
  SpawnContext,
  SpawnModifier,
  SpawnPool,
  SpawnProfile
} from '@/Types/Index'

type CreateSpawnInstanceSeedOptions = {
  spawnPointId: string
  cycleStartsAt: number
  profile: SpawnProfile
  pool: SpawnPool
  modifiers: readonly SpawnModifier[]
  context: SpawnContext
}

export function createSpawnInstanceSeed({
  spawnPointId,
  cycleStartsAt,
  profile,
  pool,
  modifiers,
  context
}: CreateSpawnInstanceSeedOptions): string {
  return JSON.stringify({
    spawnPointId,
    cycleStartsAt,
    profile: [profile.id, profile.version],
    pool: [pool.id, pool.version],
    modifiers: modifiers.map((modifier) => [modifier.id, modifier.version]),
    context: [
      context.habitatId ?? null,
      context.period ?? null,
      context.weatherId ?? null,
      context.seasonId ?? null,
      [...(context.eventIds ?? [])].sort(),
      context.nestId ?? null,
      context.nestSpeciesId ?? null,
      context.nestMigrationStartsAt ?? null
    ]
  })
}
