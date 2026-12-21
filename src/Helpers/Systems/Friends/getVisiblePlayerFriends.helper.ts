import type { PlayerFriend } from '../../../Types'
import { formatFriendCode } from './formatFriendCode.helper'

type GetVisiblePlayerFriendsArgs = {
  friends: PlayerFriend[]
  searchTerm: string
  sortDirection: 'ascending' | 'descending'
  locale: string
}

export function getVisiblePlayerFriends({
  friends,
  searchTerm,
  sortDirection,
  locale
}: GetVisiblePlayerFriendsArgs): PlayerFriend[] {
  const normalizedSearch = searchTerm.trim().toLocaleLowerCase(locale)

  return [...friends]
    .filter((friend) => {
      if (!normalizedSearch) return true

      return [
        friend.name,
        friend.friendCode,
        formatFriendCode(friend.friendCode)
      ].some((value) =>
        value.toLocaleLowerCase(locale).includes(normalizedSearch)
      )
    })
    .sort((left, right) => {
      const comparison = left.name.localeCompare(right.name, locale, {
        numeric: true,
        sensitivity: 'base'
      })

      return sortDirection === 'ascending' ? comparison : -comparison
    })
}
