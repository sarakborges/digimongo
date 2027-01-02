import type { DigimonPattern } from '@/Types/Index'

export const V_MON_TO_FLADRAMON_PATTERN: DigimonPattern = {
  id: 'v-mon-to-fladramon',
  sourceSpeciesId: 'v-mon',
  targetSpeciesId: 'fladramon',
  requirements: [
    {
      type: 'speciesCode',
      resourceId: 'fladramon',
      percentage: 20,
      amountPerUnit: 1
    },
    {
      type: 'fieldCode',
      resourceId: "Dragon's Roar",
      percentage: 15,
      amountPerUnit: 1
    },
    {
      type: 'fieldCode',
      resourceId: 'Metal Empire',
      percentage: 15,
      amountPerUnit: 1
    },
    {
      type: 'fieldCode',
      resourceId: 'Nature Spirits',
      percentage: 15,
      amountPerUnit: 1
    },
    {
      type: 'fieldCode',
      resourceId: 'Nightmare Soldiers',
      percentage: 5,
      amountPerUnit: 1
    },
    {
      type: 'attributeCode',
      resourceId: 'Vaccine',
      percentage: 10,
      amountPerUnit: 1
    },
    {
      type: 'item',
      resourceId: 'digimental-of-courage',
      percentage: 0,
      amountPerUnit: 1,
      mandatory: true
    },
    {
      type: 'digitalEnergy',
      resourceId: 'digitalEnergy',
      percentage: 0,
      amountPerUnit: 10000,
      mandatory: true
    }
  ]
}
