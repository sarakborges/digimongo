import type { DigimonPattern } from '@/Types'

export const NYAROMON_TO_PLOTMON_PATTERN: DigimonPattern = {
  "id": "nyaromon-to-plotmon",
  "sourceSpeciesId": "nyaromon",
  "targetSpeciesId": "plotmon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "plotmon",
      "percentage": 20,
      "amountPerUnit": 1
    },
    {
      "type": "fieldCode",
      "resourceId": "Nature Spirits",
      "percentage": 15,
      "amountPerUnit": 1
    },
    {
      "type": "fieldCode",
      "resourceId": "Virus Busters",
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
