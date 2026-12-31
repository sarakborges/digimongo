import { ScrollArea } from '@/Components/atoms/ScrollArea'
import '@/Components/Main/Game/FriendRequestsPanel/FriendRequestsPanel.style.css'
import { FriendRequestsSection } from '@/Components/molecules/FriendRequestsSection'

export function FriendRequestsPanel() {
  return (
    <ScrollArea>
      <div className="player-friend-requests">
        <FriendRequestsSection mode="sent" />
        <FriendRequestsSection mode="received" />
      </div>
    </ScrollArea>
  )
}
