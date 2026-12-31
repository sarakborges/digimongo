import type { DigimonPattern } from '@/Types'

export const PUKAMON_TO_GOMAMON_PATTERN: DigimonPattern = {
  "id": "pukamon-to-gomamon",
  "sourceSpeciesId": "pukamon",
  "targetSpeciesId": "gomamon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "gomamon",
      "percentage": 20,
      "amountPerUnit": 1
    },
    {
      "type": "fieldCode",
      "resourceId": "Deep Savers",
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
