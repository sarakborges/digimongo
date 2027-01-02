import React from 'react'

import { App } from './App'
import { QueryClientProvider } from '@tanstack/react-query'
import ReactDOM from 'react-dom/client'

import { getTextLanguage, getTexts } from '@/Helpers/Language/Index'
import { queryClient } from '@/Helpers/Systems/Query/QueryClient.Helper'

import '@/Assets/Main.css'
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
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </React.StrictMode>
)
