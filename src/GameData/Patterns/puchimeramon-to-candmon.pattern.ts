import type { DigimonPattern } from '@/Types'

export const PUCHIMERAMON_TO_CANDMON_PATTERN: DigimonPattern = {
  "id": "puchimeramon-to-candmon",
  "sourceSpeciesId": "puchimeramon",
  "targetSpeciesId": "candmon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "candmon",
      "percentage": 20,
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
