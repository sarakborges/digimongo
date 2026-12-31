import type { DigimonPattern } from '@/Types'

export const MINOMON_TO_WORMMON_PATTERN: DigimonPattern = {
  "id": "minomon-to-wormmon",
  "sourceSpeciesId": "minomon",
  "targetSpeciesId": "wormmon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "wormmon",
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
