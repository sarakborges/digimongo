import type { PlayerFriendRequest } from '../../../../Types'

export type PlayerFriendRequestItemProps = {
  request: PlayerFriendRequest
  mode: 'sent' | 'received'
  disabled: boolean
  onAccept: (requestId: string) => void
  onReject: (requestId: string) => void
  onCancel: (requestId: string) => void
}
