/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ACCESS_POINTS_API_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
