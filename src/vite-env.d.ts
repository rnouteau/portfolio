/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** 'hash' to use #/ URLs (static previews without rewrites). */
  readonly VITE_ROUTER?: 'hash' | 'browser'
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
