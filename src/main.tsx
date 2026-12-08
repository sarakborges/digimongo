import React from 'react'

import ReactDOM from 'react-dom/client'

import { getTextLanguage, getTexts } from './Helpers/Language'

import { Game } from './Components/Main/Game'

import './Assets/main.css'
import 'maplibre-gl/dist/maplibre-gl.css'

document.documentElement.lang = getTextLanguage()
document.title = getTexts('APP_DOCUMENT_TITLE')
document
  .querySelector<HTMLMetaElement>('meta[name="description"]')
  ?.setAttribute('content', getTexts('APP_META_DESCRIPTION'))

const themeColor = getComputedStyle(document.documentElement)
  .getPropertyValue('--palette-navy')
  .trim()
document
  .querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  ?.setAttribute('content', themeColor)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Game />
  </React.StrictMode>
)
