import type { GameNotification } from '../../../../Types'

export type PlayerFriendAddProps = {
  friendCode: string
  disabled: boolean
  onAdd: (friendCode: string) => Promise<boolean>
  notifyGameEvent: (notification: GameNotification) => void
}
