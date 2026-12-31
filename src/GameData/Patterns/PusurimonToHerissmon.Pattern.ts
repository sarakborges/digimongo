import type { DigimonPattern } from '@/Types'

export const PUSURIMON_TO_HERISSMON_PATTERN: DigimonPattern = {
  "id": "pusurimon-to-herissmon",
  "sourceSpeciesId": "pusurimon",
  "targetSpeciesId": "herissmon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "herissmon",
      "percentage": 20,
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
