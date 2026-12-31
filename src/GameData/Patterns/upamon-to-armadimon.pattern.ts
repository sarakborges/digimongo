import type { DigimonPattern } from '@/Types'

export const UPAMON_TO_ARMADIMON_PATTERN: DigimonPattern = {
  "id": "upamon-to-armadimon",
  "sourceSpeciesId": "upamon",
  "targetSpeciesId": "armadimon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "armadimon",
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
