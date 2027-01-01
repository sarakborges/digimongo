import { DARK_AREA_FIELD } from './DarkArea.Field'
import { DEEP_SAVERS_FIELD } from './DeepSavers.Field'
import { DRAGON_S_ROAR_FIELD } from './DragonSRoar.Field'
import { JUNGLE_TROOPERS_FIELD } from './JungleTroopers.Field'
import { METAL_EMPIRE_FIELD } from './MetalEmpire.Field'
import { NATURE_SPIRITS_FIELD } from './NatureSpirits.Field'
import { NIGHTMARE_SOLDIERS_FIELD } from './NightmareSoldiers.Field'
import { VIRUS_BUSTERS_FIELD } from './VirusBusters.Field'
import { WIND_GUARDIANS_FIELD } from './WindGuardians.Field'

import type { DigimonFieldDefinition } from '@/Types/Index'

export type { DigimonFieldDefinition } from '@/Types/Index'
export { DARK_AREA_FIELD } from './DarkArea.Field'
export { DRAGON_S_ROAR_FIELD } from './DragonSRoar.Field'
export { DEEP_SAVERS_FIELD } from './DeepSavers.Field'
export { JUNGLE_TROOPERS_FIELD } from './JungleTroopers.Field'
export { METAL_EMPIRE_FIELD } from './MetalEmpire.Field'
export { NIGHTMARE_SOLDIERS_FIELD } from './NightmareSoldiers.Field'
export { NATURE_SPIRITS_FIELD } from './NatureSpirits.Field'
export { VIRUS_BUSTERS_FIELD } from './VirusBusters.Field'
export { WIND_GUARDIANS_FIELD } from './WindGuardians.Field'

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
