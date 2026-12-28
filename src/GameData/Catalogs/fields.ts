export type DigimonFieldDefinition = {
  id: string
  name: string
  code: string
  image: string
  sortOrder: number
}

// prettier-ignore
export const DIGIMON_FIELDS = [
  {
    "id": "da",
    "name": "Dark Area",
    "code": "DA",
    "image": "/fields/da.png",
    "sortOrder": 1
  },
  {
    "id": "dr",
    "name": "Dragon's Roar",
    "code": "DR",
    "image": "/fields/dr.png",
    "sortOrder": 2
  },
  {
    "id": "ds",
    "name": "Deep Savers",
    "code": "DS",
    "image": "/fields/ds.png",
    "sortOrder": 3
  },
  {
    "id": "jt",
    "name": "Jungle Troopers",
    "code": "JT",
    "image": "/fields/jt.png",
    "sortOrder": 4
  },
  {
    "id": "me",
    "name": "Metal Empire",
    "code": "ME",
    "image": "/fields/me.png",
    "sortOrder": 5
  },
  {
    "id": "nso",
    "name": "Nightmare Soldiers",
    "code": "NSO",
    "image": "/fields/nso.png",
    "sortOrder": 6
  },
  {
    "id": "nsp",
    "name": "Nature Spirits",
    "code": "NSP",
    "image": "/fields/nsp.png",
    "sortOrder": 7
  },
  {
    "id": "vb",
    "name": "Virus Busters",
    "code": "VB",
    "image": "/fields/vb.png",
    "sortOrder": 8
  },
  {
    "id": "wg",
    "name": "Wind Guardians",
    "code": "WG",
    "image": "/fields/wg.png",
    "sortOrder": 9
  }
] satisfies DigimonFieldDefinition[]

export const DIGIMON_FIELD_BY_ID = Object.fromEntries(
  DIGIMON_FIELDS.map((field) => [field.id, field])
) as Record<string, DigimonFieldDefinition>

export const DIGIMON_FIELD_BY_NAME = Object.fromEntries(
  DIGIMON_FIELDS.map((field) => [field.name, field])
) as Record<string, DigimonFieldDefinition>

export default DIGIMON_FIELDS
