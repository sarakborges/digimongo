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
    updateDigimonLevel: collectionState.updateDigimonLevel,
    updateDigimonNickname: collectionState.updateDigimonNickname,
    removeDigimon: collectionState.removeDigimon,
    addSpeciesCode: profileState.addSpeciesCode,
    spendTrainingResources: profileState.spendTrainingResources,
    openDetails,
    onAfterDecompose
  })
  const digitamaState = usePlayerDigitamas({
    onDigitamaFound: profileState.recordDigitamaFound,
    onDigitamaHatched: profileState.recordDigitamaHatched
  })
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
