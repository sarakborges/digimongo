import { useGameCollection } from '../Collection'
import { useGameNotifications } from '../Notifications'
import { usePlayerProfile } from '../Profile'

export function useGamePlayerSession() {
  const profile = usePlayerProfile()
  useGameNotifications({ profile: profile.profile })
  const collection = useGameCollection()

  return {
    profile,
    collection
  }
}
