import type { GameNotification } from '../../../../Types'

export type PlayerProfileScreenProps = {
  notifyGameEvent: (notification: GameNotification) => void
  onClose: () => void
}
