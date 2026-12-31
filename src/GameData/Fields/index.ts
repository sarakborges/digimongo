import type { DigimonFieldDefinition } from '@/Types'

import { DARK_AREA_FIELD } from './dark-area.field'
import { DRAGON_S_ROAR_FIELD } from './dragon-s-roar.field'
import { DEEP_SAVERS_FIELD } from './deep-savers.field'
import { JUNGLE_TROOPERS_FIELD } from './jungle-troopers.field'
import { METAL_EMPIRE_FIELD } from './metal-empire.field'
import { NIGHTMARE_SOLDIERS_FIELD } from './nightmare-soldiers.field'
import { NATURE_SPIRITS_FIELD } from './nature-spirits.field'
import { VIRUS_BUSTERS_FIELD } from './virus-busters.field'
import { WIND_GUARDIANS_FIELD } from './wind-guardians.field'

export type { DigimonFieldDefinition } from '@/Types'
export { DARK_AREA_FIELD } from './dark-area.field'
export { DRAGON_S_ROAR_FIELD } from './dragon-s-roar.field'
export { DEEP_SAVERS_FIELD } from './deep-savers.field'
export { JUNGLE_TROOPERS_FIELD } from './jungle-troopers.field'
export { METAL_EMPIRE_FIELD } from './metal-empire.field'
export { NIGHTMARE_SOLDIERS_FIELD } from './nightmare-soldiers.field'
export { NATURE_SPIRITS_FIELD } from './nature-spirits.field'
export { VIRUS_BUSTERS_FIELD } from './virus-busters.field'
export { WIND_GUARDIANS_FIELD } from './wind-guardians.field'

export const DIGIMON_FIELDS: DigimonFieldDefinition[] = [
  DARK_AREA_FIELD,
  DRAGON_S_ROAR_FIELD,
  DEEP_SAVERS_FIELD,
  JUNGLE_TROOPERS_FIELD,
  METAL_EMPIRE_FIELD,
  NIGHTMARE_SOLDIERS_FIELD,
  NATURE_SPIRITS_FIELD,
  VIRUS_BUSTERS_FIELD,
  WIND_GUARDIANS_FIELD
]

export const DIGIMON_FIELD_BY_ID = Object.fromEntries(
  DIGIMON_FIELDS.map((field) => [field.id, field])
) as Record<string, DigimonFieldDefinition>

export const DIGIMON_FIELD_BY_NAME = Object.fromEntries(
  DIGIMON_FIELDS.map((field) => [field.name, field])
) as Record<string, DigimonFieldDefinition>
