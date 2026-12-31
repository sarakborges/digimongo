import type { DigimonPattern } from '@/Types'

export const BAUMON_TO_LOOGAMON_PATTERN: DigimonPattern = {
  "id": "baumon-to-loogamon",
  "sourceSpeciesId": "baumon",
  "targetSpeciesId": "loogamon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "loogamon",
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
      "resourceId": "Virus",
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
