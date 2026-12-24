import type { PlayerFriend } from '../../../Types'
import { formatFriendCode } from './formatFriendCode.helper'

type GetVisibleFriendsProps = {
  friends: PlayerFriend[]
  searchTerm: string
  locale: string
  sortDirection: 'ascending' | 'descending'
}

export function getVisibleFriends({
  friends,
  searchTerm,
  locale,
  sortDirection
}: GetVisibleFriendsProps) {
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
