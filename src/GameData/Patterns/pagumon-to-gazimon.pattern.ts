import type { DigimonPattern } from '@/Types'

export const PAGUMON_TO_GAZIMON_PATTERN: DigimonPattern = {
  "id": "pagumon-to-gazimon",
  "sourceSpeciesId": "pagumon",
  "targetSpeciesId": "gazimon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "gazimon",
      "percentage": 20,
      "amountPerUnit": 1
    },
    {
      "type": "fieldCode",
      "resourceId": "Nightmare Soldiers",
      "percentage": 15,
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
