import { useGameCollection } from '../Collection'
import { usePlayerDigitamas } from '../Digitamas'
import { useGameNotifications } from '../Notifications'
import { usePlayerProfile } from '../Profile'

export function useGamePlayerSession() {
  const profile = usePlayerProfile()
  const digitamas = usePlayerDigitamas()
  useGameNotifications({ profile: profile.profile })
  const collection = useGameCollection()

  return {
    profile,
    digitamas,
    collection
  }
}
