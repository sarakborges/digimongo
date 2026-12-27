import type { PlayerFriend, PlayerFriendSortMethod } from '../../../Types'

export type PlayerFriendGroup = {
  label: string
  items: PlayerFriend[]
}

export function getGroupedVisibleFriends(
  friends: PlayerFriend[],
  sortMethod: PlayerFriendSortMethod,
  locale: string
): PlayerFriendGroup[] {
  const groups = new Map<string, PlayerFriend[]>()

  for (const friend of friends) {
    let label: string

    if (sortMethod === 'friendCode') {
      label = friend.friendCode.match(/\d/)?.[0] ?? '#'
    } else {
      label = friend.name.trim().charAt(0).toLocaleUpperCase(locale) || '#'
    }

    const group = groups.get(label) ?? []
    group.push(friend)
    groups.set(label, group)
  }

  return [...groups].map(([label, items]) => ({ label, items }))
}
