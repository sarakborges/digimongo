import type { DigimonPattern } from '@/Types'

export const YARMON_TO_IMPMON_PATTERN: DigimonPattern = {
  "id": "yarmon-to-impmon",
  "sourceSpeciesId": "yarmon",
  "targetSpeciesId": "impmon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "impmon",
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
