import type { DigimonPattern } from '@/Types'

export const POROMON_TO_HAWKMON_PATTERN: DigimonPattern = {
  "id": "poromon-to-hawkmon",
  "sourceSpeciesId": "poromon",
  "targetSpeciesId": "hawkmon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "hawkmon",
      "percentage": 20,
      "amountPerUnit": 1
    },
    {
      "type": "fieldCode",
      "resourceId": "Wind Guardians",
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
