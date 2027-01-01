import { usePlayerProfile } from '@/Helpers/Systems/Profile/Index'

import { ScrollArea } from '@/Components/Atoms/ScrollArea/Index'
import { ContentPanel } from '@/Components/Molecules/ContentPanel/Index'
import { ProfileIdentity } from '@/Components/Molecules/ProfileIdentity/Index'
import { ProfileActivity } from '@/Components/Organisms/ProfileActivity/Index'

export function ProfileOverview() {
  const { profile, renamePlayerName } = usePlayerProfile()
  if (!profile) return null

  return (
    <ContentPanel role="tabpanel">
      <ScrollArea>
        <ProfileIdentity name={profile.name} onRename={renamePlayerName} />
        <ProfileActivity />
      </ScrollArea>
    </ContentPanel>
  )
}
