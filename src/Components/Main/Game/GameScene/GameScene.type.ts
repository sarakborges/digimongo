import type { useGameController } from '../../../../Helpers/Systems/Game'

export type GameSceneController = ReturnType<typeof useGameController>

export type GameSceneProps = {
  controller: GameSceneController
  onLogout: () => void
}
