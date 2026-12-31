import type { DigimonPattern } from '@/Types'

export const PUYOYOMON_TO_JELLYMON_PATTERN: DigimonPattern = {
  "id": "puyoyomon-to-jellymon",
  "sourceSpeciesId": "puyoyomon",
  "targetSpeciesId": "jellymon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "jellymon",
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
