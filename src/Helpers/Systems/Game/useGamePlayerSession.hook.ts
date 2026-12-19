import { useGameCollection } from '../Collection/useGameCollection.hook'
import { usePlayerCollection } from '../Collection/usePlayerCollection.hook'
import { usePlayerDigitamas } from '../Digitamas'
import { useGameNotifications } from '../Notifications'
import { usePlayerProfile } from '../Profile'

type UseGamePlayerSessionProps = {
  onAfterDecompose: () => void
  openDetails: (destination: 'map' | 'collection') => void
}

export function useGamePlayerSession({
  onAfterDecompose,
  openDetails
}: UseGamePlayerSessionProps) {
  const profileState = usePlayerProfile()
  const digitamaState = usePlayerDigitamas()
  const notifications = useGameNotifications({
    profile: profileState.profile
  })
  const collectionState = usePlayerCollection({
    notifyDecomposeRewards: notifications.notifyDecomposeRewards
  })
  const collectionActions = useGameCollection({
    collection: collectionState.collection,
    powerUpDigimon: collectionState.powerUpDigimon,
    updateDigimonNickname: collectionState.updateDigimonNickname,
    decomposeDigimon: collectionState.decomposeDigimon,
    openDetails,
    onAfterDecompose
  })

  return {
    ...profileState,
    ...collectionState,
    ...collectionActions,
    ...notifications,
    ...digitamaState
  }
}
