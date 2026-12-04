import React from 'react'
import ReactDOM from 'react-dom/client'

import 'maplibre-gl/dist/maplibre-gl.css'
import './Assets/main.css'

import { Game } from './Components/Main/Game'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Game />
  </React.StrictMode>
)
