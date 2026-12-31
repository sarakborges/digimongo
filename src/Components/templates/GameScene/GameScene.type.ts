import type { usePlayerLocation } from '@/Helpers/Systems/Player/usePlayerLocation.hook'
import type { usePlayerCloudSession } from '@/Helpers/Systems/PlayerCloud/usePlayerCloudSession.hook'
import type { useGamePlayerSession } from '@/Helpers/Systems/Game/useGamePlayerSession.hook'
import type { useGameWorldSession } from '@/Helpers/Systems/Game/useGameWorldSession.hook'
import type { SceneScreenLayersProps } from '@/Components/organisms/SceneScreenLayers/SceneScreenLayers.type'
import type { SceneWorldLayersProps } from '@/Components/organisms/SceneWorldLayers/SceneWorldLayers.type'

export type GameSceneController = {
  location: Pick<
    ReturnType<typeof usePlayerLocation>,
    'position' | 'error' | 'retryLocation'
  >
  cloudSession: Pick<
    ReturnType<typeof usePlayerCloudSession>,
    'isReady' | 'hasError'
  >
  navigation: SceneScreenLayersProps['navigation']
  player: {
    profile: Pick<
      ReturnType<typeof useGamePlayerSession>['profile'],
      'profile' | 'saveProfile' | 'renamePlayerName'
    >
    collection: SceneScreenLayersProps['collection']
    notifications: Pick<
      ReturnType<typeof useGamePlayerSession>['notifications'],
      'gameToasts' | 'dismissGameToast' | 'levelUpLevel' | 'dismissLevelUp'
    >
  }
  world: {
    map: Pick<
      ReturnType<typeof useGameWorldSession>['map'],
      'mapContainerRef' | 'mapReady' | 'pointsOfInterestReady' | 'handleJoystickInput'
    >
    interactions: SceneWorldLayersProps['interactions']
    capture: SceneWorldLayersProps['capture'] & SceneScreenLayersProps['capture']
  }
  loadingFinished: boolean
  handleLoadingFinished: () => void
  isMapActive: boolean
}

export type GameSceneProps = {
  controller: GameSceneController
  onLogout: () => void
}
