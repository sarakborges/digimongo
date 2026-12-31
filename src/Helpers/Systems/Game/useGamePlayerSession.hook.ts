import { useGameCollection, usePlayerCollection } from '../Collection'
import { usePlayerDigitamas } from '../Digitamas'
import { useGameNotifications } from '../Notifications'
import { usePlayerProfile } from '../Profile'

type UseGamePlayerSessionProps = {
  onAfterDecompose: () => void
}

export function useGamePlayerSession({
  onAfterDecompose,
}: UseGamePlayerSessionProps) {
  const profile = usePlayerProfile()
  const digitamas = usePlayerDigitamas()
  useGameNotifications({ profile: profile.profile })
  const collectionState = usePlayerCollection()
  const collectionActions = useGameCollection({
    collection: collectionState.collection,
    powerUpDigimon: collectionState.powerUpDigimon,
    updateDigimonNickname: collectionState.updateDigimonNickname,
    decomposeDigimon: collectionState.decomposeDigimon,
    evolveDigimon: collectionState.evolveDigimon,
    onAfterDecompose
  })

  return {
    profile,
    digitamas,
    collection: {
      ...collectionState,
      ...collectionActions
    }
  }
}
