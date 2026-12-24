/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_WS_URL?: string
  /** 'off' hides the online rooms, for hosts without the game server. */
  readonly VITE_ONLINE?: string
}
