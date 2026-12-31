import { useGameNotifications } from '../Notifications'
import { usePlayerProfile } from '../Profile'

export function useGamePlayerSession() {
  const profile = usePlayerProfile()
  useGameNotifications({ profile: profile.profile })

  return {
    profile
  }
}
