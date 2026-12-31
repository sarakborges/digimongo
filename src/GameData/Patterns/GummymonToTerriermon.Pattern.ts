import type { DigimonPattern } from '@/Types'

export const GUMMYMON_TO_TERRIERMON_PATTERN: DigimonPattern = {
  "id": "gummymon-to-terriermon",
  "sourceSpeciesId": "gummymon",
  "targetSpeciesId": "terriermon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "terriermon",
      "percentage": 20,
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
      "percentage": 15,
      "amountPerUnit": 1
    },
    {
      "type": "fieldCode",
      "resourceId": "Virus Busters",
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
