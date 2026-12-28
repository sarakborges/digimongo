import { useGameCollection, usePlayerCollection } from '../Collection'
import { usePlayerDigitamas } from '../Digitamas'
import { usePlayerInventory } from '../Inventory'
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
  const inventoryState = usePlayerInventory()
  const itemQuantities = Object.fromEntries(
    inventoryState.items.map(({ itemId, quantity }) => [itemId, quantity])
  )
  const notifications = useGameNotifications({
    profile: profileState.profile
  })
  const collectionState = usePlayerCollection({
    notifyGameEvent: notifications.notifyGameEvent
  })
  const collectionActions = useGameCollection({
    collection: collectionState.collection,
    powerUpDigimon: collectionState.powerUpDigimon,
    updateDigimonNickname: collectionState.updateDigimonNickname,
    decomposeDigimon: collectionState.decomposeDigimon,
    evolveDigimon: collectionState.evolveDigimon,
    openDetails,
    onAfterDecompose
  })

  return {
    ...profileState,
    ...collectionState,
    ...collectionActions,
    ...notifications,
    ...digitamaState,
    itemQuantities
  }
}
