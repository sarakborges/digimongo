import type { useGameController } from '../../../../Helpers/Systems/Game'

export type GameSceneController = Omit<
  ReturnType<typeof useGameController>,
  'profile'
> & {
  profile: NonNullable<ReturnType<typeof useGameController>['profile']>
}
