import type { DigimonAttribute } from '@/Types/Index'

const DIGIMON_ATTRIBUTES: DigimonAttribute[] = [
  'Data',
  'Virus',
  'Vaccine',
  'No Attribute'
]

export function isSupportedProfileAttribute(attribute: string): boolean {
  return (
    DIGIMON_ATTRIBUTES.includes(attribute as DigimonAttribute) ||
    attribute === 'None'
  )
}
