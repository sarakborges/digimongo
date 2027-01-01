import { usePlayerProfile } from '@/Helpers/Systems/Profile/Index'

import { ContentPanel } from '@/Components/molecules/ContentPanel/Index'
import { ScrollArea } from '@/Components/atoms/ScrollArea/Index'
import { ProfileActivity } from '@/Components/organisms/ProfileActivity/Index'
import { ProfileIdentity } from '@/Components/molecules/ProfileIdentity/Index'

export function ProfileOverview() {
  const { profile, renamePlayerName } = usePlayerProfile()
  if (!profile) return null

  return (
    <ContentPanel role="tabpanel">
      <ScrollArea>
        <ProfileIdentity
          name={profile.name}
          onRename={renamePlayerName}
        />
        <ProfileActivity />
      </ScrollArea>
    </ContentPanel>
  )
}
