import type { DigimonPattern } from '../../Types'

// prettier-ignore
export const DIGIMON_PATTERNS = [
  {
    "id": "koromon-to-agumon",
    "targetSpeciesId": "agumon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "agumon",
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
        "type": "fieldCode",
        "resourceId": "Dragon's Roar",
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
        "type": "fieldCode",
        "resourceId": "Metal Empire",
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
    ],
    "sourceSpeciesId": "koromon"
  },
  {
    "id": "dorimon-to-dorumon",
    "sourceSpeciesId": "dorimon",
    "targetSpeciesId": "dorumon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "dorumon",
        "percentage": 20,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Dragon's Roar",
        "percentage": 5,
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
        "resourceId": "Nightmare Soldiers",
        "percentage": 5,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Virus Busters",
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
  },
  {
    "id": "gigimon-to-guilmon",
    "sourceSpeciesId": "gigimon",
    "targetSpeciesId": "guilmon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "guilmon",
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
        "type": "fieldCode",
        "resourceId": "Dragon's Roar",
        "percentage": 15,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Metal Empire",
        "percentage": 5,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Nature Spirits",
        "percentage": 5,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Virus Busters",
        "percentage": 5,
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
  },
  {
    "id": "chibimon-to-v-mon",
    "sourceSpeciesId": "chibimon",
    "targetSpeciesId": "v-mon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "v-mon",
        "percentage": 20,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Dragon's Roar",
        "percentage": 5,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Metal Empire",
        "percentage": 5,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Nature Spirits",
        "percentage": 5,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Virus Busters",
        "percentage": 5,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Wind Guardians",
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
  },
  {
    "id": "chocomon-to-lopmon",
    "sourceSpeciesId": "chocomon",
    "targetSpeciesId": "lopmon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "lopmon",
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
  },
  {
    "id": "gummymon-to-terriermon",
    "sourceSpeciesId": "gummymon",
    "targetSpeciesId": "terriermon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "terriermon",
        "percentage": 20,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Metal Empire",
        "percentage": 5,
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
        "type": "fieldCode",
        "resourceId": "Wind Guardians",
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
  },
  {
    "id": "poromon-to-hawkmon",
    "sourceSpeciesId": "poromon",
    "targetSpeciesId": "hawkmon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "hawkmon",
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
  },
  {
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
  },
  {
    "id": "tokomon-to-patamon",
    "sourceSpeciesId": "tokomon",
    "targetSpeciesId": "patamon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "patamon",
        "percentage": 20,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Jungle Troopers",
        "percentage": 5,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Nature Spirits",
        "percentage": 5,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Virus Busters",
        "percentage": 15,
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
  },
  {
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
  },
  {
    "id": "minomon-to-wormmon",
    "sourceSpeciesId": "minomon",
    "targetSpeciesId": "wormmon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "wormmon",
        "percentage": 20,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Jungle Troopers",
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
        "type": "fieldCode",
        "resourceId": "Nightmare Soldiers",
        "percentage": 5,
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
  },
  {
    "id": "pokomon-to-renamon",
    "sourceSpeciesId": "pokomon",
    "targetSpeciesId": "renamon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "renamon",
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
        "type": "fieldCode",
        "resourceId": "Nightmare Soldiers",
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
  },
  {
    "id": "hopmon-to-monodramon",
    "sourceSpeciesId": "hopmon",
    "targetSpeciesId": "monodramon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "monodramon",
        "percentage": 20,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Dragon's Roar",
        "percentage": 5,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Metal Empire",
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
  },
  {
    "id": "wanyamon-to-gaomon",
    "sourceSpeciesId": "wanyamon",
    "targetSpeciesId": "gaomon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "gaomon",
        "percentage": 20,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Dragon's Roar",
        "percentage": 5,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Jungle Troopers",
        "percentage": 5,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Nature Spirits",
        "percentage": 15,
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
  },
  {
    "id": "budmon-to-lalamon",
    "sourceSpeciesId": "budmon",
    "targetSpeciesId": "lalamon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "lalamon",
        "percentage": 20,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Jungle Troopers",
        "percentage": 15,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Wind Guardians",
        "percentage": 5,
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
  },
  {
    "id": "tunomon-to-gabumon",
    "sourceSpeciesId": "tunomon",
    "targetSpeciesId": "gabumon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "gabumon",
        "percentage": 20,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Metal Empire",
        "percentage": 5,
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
        "percentage": 5,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Wind Guardians",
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
  },
  {
    "id": "tanemon-to-palmon",
    "sourceSpeciesId": "tanemon",
    "targetSpeciesId": "palmon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "palmon",
        "percentage": 20,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Jungle Troopers",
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
  },
  {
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
  },
  {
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
  },
  {
    "id": "mochimon-to-tentomon",
    "sourceSpeciesId": "mochimon",
    "targetSpeciesId": "tentomon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "tentomon",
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
  },
  {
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
  },
  {
    "id": "pagumon-to-gazimon",
    "sourceSpeciesId": "pagumon",
    "targetSpeciesId": "gazimon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "gazimon",
        "percentage": 20,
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
  },
  {
    "id": "puchimeramon-to-candmon",
    "sourceSpeciesId": "puchimeramon",
    "targetSpeciesId": "candmon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "candmon",
        "percentage": 20,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Nightmare Soldiers",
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
  },
  {
    "id": "munmon-to-lunamon",
    "sourceSpeciesId": "munmon",
    "targetSpeciesId": "lunamon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "lunamon",
        "percentage": 20,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Nightmare Soldiers",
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
  },
  {
    "id": "kyokyomon-to-ryudamon",
    "sourceSpeciesId": "kyokyomon",
    "targetSpeciesId": "ryudamon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "ryudamon",
        "percentage": 20,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Dragon's Roar",
        "percentage": 5,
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
  },
  {
    "id": "furafimon-to-pteromon",
    "sourceSpeciesId": "furafimon",
    "targetSpeciesId": "pteromon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "pteromon",
        "percentage": 20,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Wind Guardians",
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
  },
  {
    "id": "chicchimon-to-falcomon-2006",
    "sourceSpeciesId": "chicchimon",
    "targetSpeciesId": "falcomon-2006",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "falcomon-2006",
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
  },
  {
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
  },
  {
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
  },
  {
    "id": "baumon-to-loogamon",
    "sourceSpeciesId": "baumon",
    "targetSpeciesId": "loogamon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "loogamon",
        "percentage": 20,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Nightmare Soldiers",
        "percentage": 5,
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
  },
  {
    "id": "bosamon-to-angoramon",
    "sourceSpeciesId": "bosamon",
    "targetSpeciesId": "angoramon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "angoramon",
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
  },
  {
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
  },
  {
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
  },
  {
    "id": "pusurimon-to-herissmon",
    "sourceSpeciesId": "pusurimon",
    "targetSpeciesId": "herissmon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "herissmon",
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
  },
  {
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
  },
  {
    "id": "sakuttomon-to-ludomon",
    "sourceSpeciesId": "sakuttomon",
    "targetSpeciesId": "ludomon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "ludomon",
        "percentage": 20,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Metal Empire",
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
  },
  {
    "id": "shaomon-to-labramon",
    "sourceSpeciesId": "shaomon",
    "targetSpeciesId": "labramon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "labramon",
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
        "type": "fieldCode",
        "resourceId": "Nightmare Soldiers",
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
  },
  {
    "id": "yarmon-to-impmon",
    "sourceSpeciesId": "yarmon",
    "targetSpeciesId": "impmon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "impmon",
        "percentage": 20,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Nightmare Soldiers",
        "percentage": 5,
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
  },
  {
    "id": "v-mon-to-fladramon",
    "sourceSpeciesId": "v-mon",
    "targetSpeciesId": "fladramon",
    "requirements": [
      {
        "type": "speciesCode",
        "resourceId": "fladramon",
        "percentage": 20,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Dragon's Roar",
        "percentage": 15,
        "amountPerUnit": 1
      },
      {
        "type": "fieldCode",
        "resourceId": "Metal Empire",
        "percentage": 15,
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
        "resourceId": "Nightmare Soldiers",
        "percentage": 5,
        "amountPerUnit": 1
      },
      {
        "type": "attributeCode",
        "resourceId": "Vaccine",
        "percentage": 10,
        "amountPerUnit": 1
      },
      {
        "type": "item",
        "resourceId": "digimental-of-courage",
        "percentage": 0,
        "amountPerUnit": 1,
        "mandatory": true
      },
      {
        "type": "digitalEnergy",
        "resourceId": "digitalEnergy",
        "percentage": 0,
        "amountPerUnit": 10000,
        "mandatory": true
      }
    ]
  }
] satisfies DigimonPattern[]

export default DIGIMON_PATTERNS
