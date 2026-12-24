export type AssetKey = 'kitBadges' | 'venueMurals' | 'ground' | 'ball' | 'playerTeal' | 'playerOrange' | 'shot' | 'pass' | 'chip' | 'thru' | 'bicycle' | 'save' | 'goal' | 'music'
/**
 * Optional URLs relative to client/public or absolute URLs.
 * Use a PNG for ground, GLB for players and ball, WAV for match sounds, and MP3/OGG for `music`.
 * An unset or failed override leaves the procedural asset active.
 */
export const assetManifest: Partial<Record<AssetKey,string>> = {
  kitBadges: new URL('./characters/kit-badges-v1.webp',import.meta.url).href,
  venueMurals: new URL('./venues/art/sidelines-v1.webp',import.meta.url).href,
}

export function assetUrl(key:AssetKey) {
  const path = assetManifest[key]
  return path ? new URL(path,document.baseURI).href : undefined
}

export function overrideAssets(overrides:Partial<Record<AssetKey,string>>) {
  Object.assign(assetManifest,overrides)
}
