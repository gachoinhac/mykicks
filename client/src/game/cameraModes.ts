/** 'steady' and 'wide' hold still until the ball nears the edge of the picture; 'auto' and 'close' chase it. */
export const cameraModes=['steady','wide','auto','close'] as const
export type CameraMode=typeof cameraModes[number]
