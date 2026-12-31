import type { DigimonPattern } from '@/Types'

export const KAPURIMON_TO_HAGURUMON_PATTERN: DigimonPattern = {
  "id": "kapurimon-to-hagurumon",
  "sourceSpeciesId": "kapurimon",
  "targetSpeciesId": "hagurumon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "hagurumon",
      "percentage": 20,
      "amountPerUnit": 1
    },
    {
      "type": "fieldCode",
      "resourceId": "Metal Empire",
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
