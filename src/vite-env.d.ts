/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Set to '1' by the single-file preview build to switch on hash routing. */
  readonly VITE_HASH_ROUTER?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
