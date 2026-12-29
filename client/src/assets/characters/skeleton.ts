/** Bone order of the player skeleton. Left is -X, and every model faces +Z. */
export const bone={hips:0,chest:1,head:2,tail:3,
  legL:4,shinL:5,footL:6,armL:7,foreL:8,
  legR:9,shinR:10,footR:11,armR:12,foreR:13} as const
/** Joint positions in metres. Leg and arm values are relative to their parent bone. */
export const joints={
  hips:.950,chest:.13,neck:.375,tailY:.30,tailZ:-.120,
  legX:.102,legY:-.035,knee:-.415,ankle:-.395,
  armX:.172,armY:.200,elbow:-.245,wrist:-.226,
}
export const sole={y:-.096,heel:-.112,toe:.238}
