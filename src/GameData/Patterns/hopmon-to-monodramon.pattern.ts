import type { DigimonPattern } from '@/Types'

export const HOPMON_TO_MONODRAMON_PATTERN: DigimonPattern = {
  "id": "hopmon-to-monodramon",
  "sourceSpeciesId": "hopmon",
  "targetSpeciesId": "monodramon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "monodramon",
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
      "resourceId": "Metal Empire",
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
