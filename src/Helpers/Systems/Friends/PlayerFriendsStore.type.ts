import type { PlayerFriendsActionMethods } from './PlayerFriendsAction.type'

export type PlayerFriendsStoreState = PlayerFriendsActionMethods & {
  isBusy: boolean
}
