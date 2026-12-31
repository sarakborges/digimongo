import type { PlayerFriendsActionMethods } from '@/Helpers/Systems/Friends/PlayerFriendsAction.type'

export type PlayerFriendsStoreState = PlayerFriendsActionMethods & {
  isBusy: boolean
}
