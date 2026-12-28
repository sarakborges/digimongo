type CatalogManifest = {
  version: number
  digimons: string[]
  attacks: string
  items: string
  itemCategories: string
  fields: string
  digitamas: string
  patterns: string
  referenceAttacks: string
}

// prettier-ignore
export const CATALOG_MANIFEST = {
  "version": 5,
  "digimons": [
    "agumon",
    "angoramon",
    "armadimon",
    "baumon",
    "bibimon",
    "bosamon",
    "budmon",
    "candmon",
    "chappumon",
    "chibimon",
    "chicchimon",
    "chocomon",
    "dorimon",
    "dorumon",
    "falcomon-2006",
    "fladramon",
    "furafimon",
    "furimon",
    "gabumon",
    "gaomon",
    "gazimon",
    "gigimon",
    "gomamon",
    "guilmon",
    "gummymon",
    "hagurumon",
    "hawkmon",
    "herissmon",
    "hopmon",
    "impmon",
    "jellymon",
    "kamemon",
    "kapurimon",
    "keramon",
    "koromon",
    "kyokyomon",
    "labramon",
    "lalamon",
    "liollmon",
    "loogamon",
    "lopmon",
    "ludomon",
    "lunamon",
    "minomon",
    "mochimon",
    "monodramon",
    "munmon",
    "nyaromon",
    "pagumon",
    "palmon",
    "patamon",
    "piyomon",
    "plotmon",
    "pokomon",
    "poromon",
    "pteromon",
    "puchimeramon",
    "pukamon",
    "pulsemon",
    "pusurimon",
    "puyoyomon",
    "pyocomon",
    "renamon",
    "ryudamon",
    "sakuttomon",
    "shaomon",
    "tanemon",
    "tentomon",
    "terriermon",
    "tokomon",
    "tsumemon",
    "tunomon",
    "upamon",
    "v-mon",
    "wanyamon",
    "wormmon",
    "yarmon"
  ],
  "attacks": "attacks.ts",
  "items": "items.ts",
  "itemCategories": "item-categories.ts",
  "fields": "fields.ts",
  "digitamas": "digitamas.ts",
  "patterns": "patterns.ts",
  "referenceAttacks": "reference-attacks.ts"
} satisfies CatalogManifest

export default CATALOG_MANIFEST
