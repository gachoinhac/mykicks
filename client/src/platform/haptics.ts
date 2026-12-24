import { Capacitor } from '@capacitor/core'
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics'

export type Pulse = 'tap' | 'shot' | 'goal' | 'bicycle'

export async function pulse(kind:Pulse) {
  if (Capacitor.isNativePlatform()) {
    try {
      if (kind === 'goal') {
        await Haptics.notification({type:NotificationType.Success})
      } else {
        const style = kind === 'tap' ? ImpactStyle.Light : kind === 'bicycle' ? ImpactStyle.Heavy : ImpactStyle.Medium
        await Haptics.impact({style})
      }
      return
    } catch {}
  }
  try {
    navigator.vibrate?.(kind === 'goal' ? [35,50,45] : kind === 'tap' ? 10 : kind === 'bicycle' ? 38 : 24)
  } catch {}
}
