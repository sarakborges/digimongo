import type { SpawnContext, SpawnModifier } from '../../Types'
import { matchesSpawnModifierContext } from './matchesSpawnModifierContext.helper'

export function getApplicableSpawnModifiers(
  modifiers: readonly SpawnModifier[],
  context: SpawnContext
): SpawnModifier[] {
  return modifiers
    .filter((modifier) => matchesSpawnModifierContext(modifier, context))
    .sort((first, second) =>
      first.id < second.id ? -1 : first.id > second.id ? 1 : 0
    )
}
