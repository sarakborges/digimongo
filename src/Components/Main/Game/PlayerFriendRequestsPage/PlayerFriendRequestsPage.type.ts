import type { PlayerFriendRequest } from '../../../../Types'

export type PlayerFriendRequestsPageProps = {
  requests: PlayerFriendRequest[]
  mode: 'sent' | 'received'
  disabled: boolean
  onAccept: (requestId: string) => void
  onReject: (requestId: string) => void
  onCancel: (requestId: string) => void
}
