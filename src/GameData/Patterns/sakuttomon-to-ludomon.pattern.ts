import type { DigimonPattern } from '@/Types'

export const SAKUTTOMON_TO_LUDOMON_PATTERN: DigimonPattern = {
  "id": "sakuttomon-to-ludomon",
  "sourceSpeciesId": "sakuttomon",
  "targetSpeciesId": "ludomon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "ludomon",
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
