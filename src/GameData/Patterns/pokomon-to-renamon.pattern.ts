import type { DigimonPattern } from '@/Types'

export const POKOMON_TO_RENAMON_PATTERN: DigimonPattern = {
  "id": "pokomon-to-renamon",
  "sourceSpeciesId": "pokomon",
  "targetSpeciesId": "renamon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "renamon",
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
      "resourceId": "Data",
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
