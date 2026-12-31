import type { DigimonPattern } from '@/Types'

export const MOCHIMON_TO_TENTOMON_PATTERN: DigimonPattern = {
  "id": "mochimon-to-tentomon",
  "sourceSpeciesId": "mochimon",
  "targetSpeciesId": "tentomon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "tentomon",
      "percentage": 20,
      "amountPerUnit": 1
    },
    {
      "type": "fieldCode",
      "resourceId": "Nature Spirits",
      "percentage": 15,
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
