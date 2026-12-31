import type { DigimonPattern } from '@/Types'

export const CHOCOMON_TO_LOPMON_PATTERN: DigimonPattern = {
  "id": "chocomon-to-lopmon",
  "sourceSpeciesId": "chocomon",
  "targetSpeciesId": "lopmon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "lopmon",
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
