import type { DigimonPattern } from '@/Types'

export const PYOCOMON_TO_PIYOMON_PATTERN: DigimonPattern = {
  "id": "pyocomon-to-piyomon",
  "sourceSpeciesId": "pyocomon",
  "targetSpeciesId": "piyomon",
  "requirements": [
    {
      "type": "speciesCode",
      "resourceId": "piyomon",
      "percentage": 20,
      "amountPerUnit": 1
    },
    {
      "type": "fieldCode",
      "resourceId": "Wind Guardians",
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
