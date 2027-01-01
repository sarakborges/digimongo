import type { CapturedDigimon, DigimonSpecies } from '@/Types/Index'

export function getDigimonDisplayName(
  digimon: Pick<CapturedDigimon, 'name' | 'nickname'>,
  species?: Pick<DigimonSpecies, 'name'>
): string {
  return digimon.nickname?.trim() || species?.name || digimon.name
}
