import type { GameNotification, PlayerProfile } from '../../../Types'

export type UseGameNotificationsProps = {
  profile: PlayerProfile | null
}

export type NotifyGameEvent = (notification: GameNotification) => void
