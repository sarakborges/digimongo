import type { DigimonPattern } from '@/Types'

export const BUDMON_TO_LALAMON_PATTERN: DigimonPattern = {
  "id": "budmon-to-lalamon",
  "sourceSpeciesId": "budmon",
  "targetSpeciesId": "lalamon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "lalamon",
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
      "resourceId": "Wind Guardians",
      "percentage": 5,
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
