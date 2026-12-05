import React from 'react'
import ReactDOM from 'react-dom/client'

import { getTextLanguage, getTexts } from './Helpers/Language'

import { Game } from './Components/Main/Game'

import 'maplibre-gl/dist/maplibre-gl.css'
import './Assets/main.css'

document.documentElement.lang = getTextLanguage()
document.title = getTexts('APP_DOCUMENT_TITLE')
document
  .querySelector<HTMLMetaElement>('meta[name="description"]')
  ?.setAttribute('content', getTexts('APP_META_DESCRIPTION'))

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Game />
  </React.StrictMode>
)
