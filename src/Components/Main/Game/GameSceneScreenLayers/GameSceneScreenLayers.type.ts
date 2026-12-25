import type { GameSceneController } from '../GameScene/GameScene.type'

export type GameSceneScreenLayersProps = {
  controller: GameSceneController
  onLogout: () => void
}
