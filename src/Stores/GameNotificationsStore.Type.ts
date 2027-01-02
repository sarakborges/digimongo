import type { GameNotification, GameToast } from '@/Types/Index'

export type GameNotificationsStoreState = {
  gameToasts: GameToast[]
  levelUpLevel: number | null
  nextToastId: number
  enqueueGameToast: (message: string) => void
  dismissGameToast: (toastId: number) => void
  setLevelUpLevel: (level: number | null) => void
  dismissLevelUp: () => void
  notifyGameEvent: (notification: GameNotification) => void
  reset: () => void
}
