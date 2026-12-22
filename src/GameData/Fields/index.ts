import fields from '../Catalogs/fields.json'

export type DigimonFieldDefinition = {
  id: string
  name: string
  code: string
  image: string
  sortOrder: number
}

export const DIGIMON_FIELDS = fields as DigimonFieldDefinition[]

export const DIGIMON_FIELD_BY_ID = Object.fromEntries(
  DIGIMON_FIELDS.map((field) => [field.id, field])
) as Record<string, DigimonFieldDefinition>

export const DIGIMON_FIELD_BY_NAME = Object.fromEntries(
  DIGIMON_FIELDS.map((field) => [field.name, field])
) as Record<string, DigimonFieldDefinition>
