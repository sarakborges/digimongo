import { ScrollArea } from '@/Components/Atoms/ScrollArea/Index'
import { FriendRequestsSection } from '@/Components/Molecules/FriendRequestsSection/Index'

import './FriendRequestsPanel.Style.css'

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
