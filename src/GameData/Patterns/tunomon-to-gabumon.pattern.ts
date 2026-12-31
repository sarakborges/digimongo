import type { DigimonPattern } from '@/Types'

export const TUNOMON_TO_GABUMON_PATTERN: DigimonPattern = {
  "id": "tunomon-to-gabumon",
  "sourceSpeciesId": "tunomon",
  "targetSpeciesId": "gabumon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "gabumon",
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
      "percentage": 5,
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
