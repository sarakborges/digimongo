import { S2_LEVELS, getS2CellTokens } from './lib/get-s2-cell-tokens.mjs'
import { selectDungeonPois } from './lib/select-dungeon-pois.mjs'
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

const DISTRIBUTION_VERSION = 1

function parseArguments(argumentsList) {
  const options = {
    input: resolve('public/data/pois.geojson'),
    output: resolve('public/data/dungeons.geojson'),
    help: false
  }

  for (let index = 0; index < argumentsList.length; index += 1) {
    const argument = argumentsList[index]

    if (argument === '--help' || argument === '-h') {
      options.help = true
    } else if (argument === '--input') {
      const value = argumentsList[++index]
      if (!value) {
        throw new Error('--input requires a file path.')
      }
      options.input = resolve(value)
    } else if (argument.startsWith('--input=')) {
      const value = argument.slice(8)
      if (!value) {
        throw new Error('--input requires a file path.')
      }
      options.input = resolve(value)
    } else if (argument === '--output') {
      const value = argumentsList[++index]
      if (!value) {
        throw new Error('--output requires a file path.')
      }
      options.output = resolve(value)
    } else if (argument.startsWith('--output=')) {
      const value = argument.slice(9)
      if (!value) {
        throw new Error('--output requires a file path.')
      }
      options.output = resolve(value¶»§q«^