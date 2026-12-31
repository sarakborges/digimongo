import type { DigimonPattern } from '@/Types'

export const FURAFIMON_TO_PTEROMON_PATTERN: DigimonPattern = {
  "id": "furafimon-to-pteromon",
  "sourceSpeciesId": "furafimon",
  "targetSpeciesId": "pteromon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "pteromon",
      "percentage": 20,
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
