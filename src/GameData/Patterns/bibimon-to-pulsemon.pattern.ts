import type { DigimonPattern } from '@/Types'

export const BIBIMON_TO_PULSEMON_PATTERN: DigimonPattern = {
  "id": "bibimon-to-pulsemon",
  "sourceSpeciesId": "bibimon",
  "targetSpeciesId": "pulsemon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "pulsemon",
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
