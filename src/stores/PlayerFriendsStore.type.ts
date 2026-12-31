import type {
  PlayerFriendActionNotifier,
  PlayerFriendsActionMethods
} from '@/Helpers/Systems/Friends/PlayerFriendsAction.type'

export type PlayerFriendsStoreState = PlayerFriendsActionMethods & {
  isBusy: boolean
  notifyGameEvent: PlayerFriendActionNotifier
  setNotifyGameEvent: (notifyGameEvent: PlayerFriendActionNotifier) => void
}
