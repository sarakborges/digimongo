import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

const WIKIDATA_API = 'https://www.wikidata.org/w/api.php'
const COMMONS_API = 'https://commons.wikimedia.org/w/api.php'
const DEFAULT_INPUT = resolve('public/data/pois.geojson')
const DEFAULT_OUTPUT = resolve('.cache/poi-images/wikidata-audit.json')
const DEFAULT_CACHE = resolve('.cache/poi-images/wikidata-cache.json')
const USER_AGENT =
  'Digimongo/0.1 (https://github.com/sarakborges/digimongo; POI image-source audit)'
const CACHE_TTL_MS = 30 * 24 * 60 * 60 * 1000
const REQUEST_DELAY_MS = 120
const BATCH_SIZE = 50
const CATEGORY_SAMPLE_SIZE = 8

function parseArguments(args) {
  const options = {
    input: DEFAULT_INPUT,
    output: DEFAULT_OUTPUT,
    cache: DEFAULT_CACHE,
    refresh: false
  }

  for (let index = 0; index < args.length; index += 1) {
    const argument = args[index]
    if (argument === '--refresh') {
      options.refresh = true
      continue
    }

    const values = {
      '--input': 'input',
      '--output': 'output',
      '--cache': 'cache'
    }
    const key = values[argument]
    if (!key || !args[index + 1]) {
      throw new Error('Unknown or incomplete argument: ' + argument)
    }
    options[key] = resolve(args[index + 1])
    index += 1
  }

  return options
}

function sleep(milliseconds) {
  return new Promise((resolvePromise) =>
    setTimeout(resolvePromise, milliseconds)
  )
}

function splitIntoBatches(values, size ¶»§q«^