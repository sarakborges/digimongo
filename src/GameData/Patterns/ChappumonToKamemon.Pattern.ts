import type { DigimonPattern } from '@/Types'

export const CHAPPUMON_TO_KAMEMON_PATTERN: DigimonPattern = {
  "id": "chappumon-to-kamemon",
  "sourceSpeciesId": "chappumon",
  "targetSpeciesId": "kamemon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "kamemon",
      "percentage": 20,
      "amountPerUnit": 1
    },
    {
      "type": "fieldCode",
      "resourceId": "Deep Savers",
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
