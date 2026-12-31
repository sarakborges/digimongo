import type { DigimonPattern } from '@/Types'

export const TANEMON_TO_PALMON_PATTERN: DigimonPattern = {
  "id": "tanemon-to-palmon",
  "sourceSpeciesId": "tanemon",
  "targetSpeciesId": "palmon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "palmon",
      "percentage": 20,
      "amountPerUnit": 1
    },
    {
      "type": "fieldCode",
      "resourceId": "Jungle Troopers",
      "percentage": 15,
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
