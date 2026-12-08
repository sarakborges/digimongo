import { type MutableRefObject, useEffect, useRef, useState } from 'react'

import {
  type ExpressionSpecification,
  type GeoJSONSource,
  Map as MapLibreMap,
  setWorkerUrl
} from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'

import type {
  Coordinates,
  DigimonEncounter,
  PointOfInterest,
  PointOfInterestImageAttribution
} from '../../../Types'

import {
  DIGIMON_FALLBACK_ARTWORK,
  DIGIMON_SPECIES
} from '../../../Constants/Digimon.constants'
import {
  GAME_ZOOM,
  MAP_MAX_PITCH,
  MAP_MAX_ZOOM,
  MAP_MIN_ZOOM,
  MAP_PITCH,
  MAP_STYLE_URL,
  SPAWN_RADIUS_METERS
} from '../../../Constants/Game.constants'

import {
  createPointCollection,
  createRadiusPolygon,
  getDistanceInMeters
} from '../../Geo'
import { applyMapPalette, getMarkerHit, isInsideCircle } from '../../Map'

setWorkerUrl(workerUrl)

const DIGIMON_MAP_SPRITE_SIZE = 153
const DIGIMON_MAP_SPRITE_PIXEL_RATIO = 3

function loadMapImage(source: string): Promise<ImageData | null> {
  return new Promise((resolve) => {
    const image = new Image()
    image.decoding = 'async'
    image.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = DIGIMON_MAP_SPRITE_SIZE
      canvas.height = DIGIMON_MAP_SPRITE_SIZE
      const context = canvas.getContext('2d')

      if (!context) {
        resolve(null)
        return
      }

      const sourceWidth = image.naturalWidth || image.width
      const sourceHeight = image.naturalHeight ¶»§q«^