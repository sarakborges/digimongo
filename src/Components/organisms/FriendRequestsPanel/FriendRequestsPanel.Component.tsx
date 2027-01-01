import { ScrollArea } from '@/Components/atoms/ScrollArea/Index'
import '@/Components/organisms/FriendRequestsPanel/FriendRequestsPanel.Style.css'
import { FriendRequestsSection } from '@/Components/molecules/FriendRequestsSection/Index'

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
