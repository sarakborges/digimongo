import type { DigimonPattern } from '@/Types'

export const TSUMEMON_TO_KERAMON_PATTERN: DigimonPattern = {
  "id": "tsumemon-to-keramon",
  "sourceSpeciesId": "tsumemon",
  "targetSpeciesId": "keramon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "keramon",
      "percentage": 20,
      "amountPerUnit": 1
    },
    {
      "type": "fieldCode",
      "resourceId": "Dark Area",
      "percentage": 5,
      "amountPerUnit": 1
    },
    {
      "type": "fieldCode",
      "resourceId": "Nightmare Soldiers",
      "percentage": 15,
      "amountPerUnit": 1
    },
    {
      "type": "attributeCode",
      "resourceId": "Virus",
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
