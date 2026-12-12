import { useGameCollection, usePlayerCollection } from '../Collection'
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
  const collectionState = usePlayerCollection()
  const collectionActions = useGameCollection({
    collection: collectionState.collection,
    powerUpDigimon: collectionState.powerUpDigimon,
    updateDigimonNickname: collectionState.updateDigimonNickname,
    decomposeDigimon: collectionState.decomposeDigimon,
    openDetails,
    onAfterDecompose
  })
  const digitamaState = usePlayerDigitamas()
  const notifications = useGameNotifications({
    profile: profileState.profile,
    digitamas: digitamaState.digitamas
  })

  return {
    ...profileState,
    ...collectionState,
    ...collectionActions,
    ...notifications,
    ...digitamaState
  }
}
