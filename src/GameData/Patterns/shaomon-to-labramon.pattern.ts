import type { DigimonPattern } from '@/Types'

export const SHAOMON_TO_LABRAMON_PATTERN: DigimonPattern = {
  "id": "shaomon-to-labramon",
  "sourceSpeciesId": "shaomon",
  "targetSpeciesId": "labramon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "labramon",
      "percentage": 20,
      "amountPerUnit": 1
    },
    {
      "type": "fieldCode",
      "resourceId": "Nature Spirits",
      "percentage": 5,
      "amountPerUnit": 1
    },
    {
      "type": "fieldCode",
      "resourceId": "Nightmare Soldiers",
      "percentage": 5,
      "amountPerUnit": 1
    },
    {
      "type": "attributeCode",
      "resourceId": "Vaccine",
      "percentage": 5,
      "amountPerUnit": 1
    },
    {
      "type": "digitalEnergy",
      "resourceId": "digitalEnergy",
      "percentage": 0,
      "amountPerUnit": 5000,
      "mandatory": true
    }
  ]
}
