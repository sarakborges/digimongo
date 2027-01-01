import { useGameNotifications } from '@/Helpers/Systems/Notifications/Index'
import { usePlayerProfile } from '@/Helpers/Systems/Profile/Index'

export function useGamePlayerSession() {
  const profile = usePlayerProfile()
  useGameNotifications({ profile: profile.profile })

  return {
    profile
  }
}
