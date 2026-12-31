import type { DigimonPattern } from '@/Types'

export const FURIMON_TO_LIOLLMON_PATTERN: DigimonPattern = {
  "id": "furimon-to-liollmon",
  "sourceSpeciesId": "furimon",
  "targetSpeciesId": "liollmon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "liollmon",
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
