import type { DigimonPattern } from '@/Types'

export const MUNMON_TO_LUNAMON_PATTERN: DigimonPattern = {
  "id": "munmon-to-lunamon",
  "sourceSpeciesId": "munmon",
  "targetSpeciesId": "lunamon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "lunamon",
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
