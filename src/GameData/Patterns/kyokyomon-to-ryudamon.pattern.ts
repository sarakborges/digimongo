import type { DigimonPattern } from '@/Types'

export const KYOKYOMON_TO_RYUDAMON_PATTERN: DigimonPattern = {
  "id": "kyokyomon-to-ryudamon",
  "sourceSpeciesId": "kyokyomon",
  "targetSpeciesId": "ryudamon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "ryudamon",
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
      "resourceId": "Nature Spirits",
      "percentage": 5,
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
