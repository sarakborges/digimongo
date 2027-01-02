import type { PlayerFriendsActionMethods } from '@/Helpers/Systems/Friends/PlayerFriendsAction.Type'

export type PlayerFriendsStoreState = PlayerFriendsActionMethods & {
  isBusy: boolean
}
