import type { DigimonPattern } from '@/Types'

export const WANYAMON_TO_GAOMON_PATTERN: DigimonPattern = {
  "id": "wanyamon-to-gaomon",
  "sourceSpeciesId": "wanyamon",
  "targetSpeciesId": "gaomon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "gaomon",
      "percentage": 20,
      "amountPerUnit": 1
    },
    {
      "type": "fieldCode",
      "resourceId": "Dragon's Roar",
      "percentage": 5,
      "amountPerUnit": 1
    },
    {
      "type": "fieldCode",
      "resourceId": "Jungle Troopers",
      "percentage": 5,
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
