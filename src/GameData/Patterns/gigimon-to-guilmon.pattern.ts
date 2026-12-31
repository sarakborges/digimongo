import type { DigimonPattern } from '@/Types'

export const GIGIMON_TO_GUILMON_PATTERN: DigimonPattern = {
  "id": "gigimon-to-guilmon",
  "sourceSpeciesId": "gigimon",
  "targetSpeciesId": "guilmon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "guilmon",
      "percentage": 20,
      "amountPerUnit": 1
    },
    {
      "type": "fieldCode",
      "resourceId": "Deep Savers",
      "percentage": 5,
      "amountPerUnit": 1
    },
    {
      "type": "fieldCode",
      "resourceId": "Dragon's Roar",
      "percentage": 15,
      "amountPerUnit": 1
    },
    {
      "type": "fieldCode",
      "resourceId": "Metal Empire",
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
      "type": "fieldCode",
      "resourceId": "Virus Busters",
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
