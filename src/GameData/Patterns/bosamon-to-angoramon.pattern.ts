import type { DigimonPattern } from '@/Types'

export const BOSAMON_TO_ANGORAMON_PATTERN: DigimonPattern = {
  "id": "bosamon-to-angoramon",
  "sourceSpeciesId": "bosamon",
  "targetSpeciesId": "angoramon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "angoramon",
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
