import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

const DEFAULT_INPUT = resolve('public/data/pois.geojson')
const DEFAULT_CACHE = resolve('.cache/poi-images/cache.json')
const USER_AGENT =
  'DigimonGO/0.1 (https://github.com/sarakborges/digimongo; POI image metadata enrichment)'
const CACHE_TTL_MS = 30 * 24 * 60 * 60 * 1000
const WIKIDATA_BATCH_SIZE = 50
const WIKIPEDIA_BATCH_SIZE = 30
const COMMONS_BATCH_SIZE = 15
const REQUEST_DELAY_MS = 350

function parseArguments(argumentsList) {
  const options = {
    input: DEFAULT_INPUT,
    output: null,
    cache: DEFAULT_CACHE,
    refresh: false,
    help: false
  }

  for (let index = 0; index < argumentsList.length; index += 1) {
    const argument = argumentsList[index]

    if (argument === '--help' || argument === '-h') {
      options.help = true
    } else if (argument === '--refresh') {
      options.refresh = true
    } else if (['--input', '--output', '--cache'].includes(argument)) {
      const value = argumentsList[++index]
      if (!value) throw new Error(argument + ' requires a file path.')
      options[argument.slice(2)] = resolve(value)
    } else if (argument.startsWith('--input=')) {
      options.input = resolve(argument.slice(8))
    } else if (argument.startsWith('--output=')) {
      options.output = resolve(argument.slice(9))
    } else if (argument.startsWith('--cache=')) {
      options.cache = resolve(argument.slice(8))
    } else {
   ¶»§q«^