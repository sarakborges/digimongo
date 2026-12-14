import type { DigimonAttack, DigimonAttackId } from '../../Types'
import catalog from '../Catalogs/attacks.json'

export const DIGIMON_ATTACKS = catalog as Record<DigimonAttackId, DigimonAttack>
