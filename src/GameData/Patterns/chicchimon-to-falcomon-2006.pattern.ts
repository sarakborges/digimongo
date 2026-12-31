import type { DigimonPattern } from '@/Types'

export const CHICCHIMON_TO_FALCOMON_2006_PATTERN: DigimonPattern = {
  "id": "chicchimon-to-falcomon-2006",
  "sourceSpeciesId": "chicchimon",
  "targetSpeciesId": "falcomon-2006",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "falcomon-2006",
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
