import type {
  PlayerFriendActionNotifier,
  PlayerFriendsActionMethods
} from './PlayerFriendsAction.type'

export type PlayerFriendsStoreState = PlayerFriendsActionMethods & {
  isBusy: boolean
  notifyGameEvent: PlayerFriendActionNotifier
  setNotifyGameEvent: (notifyGameEvent: PlayerFriendActionNotifier) => void
}
