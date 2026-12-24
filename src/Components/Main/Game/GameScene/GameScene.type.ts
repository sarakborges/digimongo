import type { useGameController } from '../../../../Helpers/Systems/Game'

export type GameSceneProps = {
  controller: ReturnType<typeof useGameController>
  onLogout: () => void
}
