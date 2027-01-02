import type { GameNotification, PlayerProfile } from '@/Types/Index'

export type UseGameNotificationsProps = {
  profile: PlayerProfile | null
}

export type NotifyGameEvent = (notification: GameNotification) => void
