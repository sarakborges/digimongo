import type { useGameController } from '../../../../Helpers/Systems/Game'

export type GameSceneController = Omit<
  ReturnType<typeof useGameController>,
  'profile'
> & {
  profile: NonNullable<ReturnType<typeof useGameController>['profile']>
}

export type GameSceneProps = {
  controller: ReturnType<typeof useGameController>
  onLogout: () => void
}
