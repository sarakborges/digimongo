import type {
  PlayerFriend,
  PlayerFriendSortMethod
} from '../../../Types'
import { formatFriendCode } from './formatFriendCode.helper'

type GetVisibleFriendsProps = {
  friends: PlayerFriend[]
  searchTerm: string
  locale: string
  sortDirection: 'ascending' | 'descending'
  sortMethod: PlayerFriendSortMethod
}

export function getVisibleFriends({
  friends,
  searchTerm,
  locale,
  sortDirection,
  sortMethod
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
      const leftValue =
        sortMethod === 'friendCode' ? left.friendCode : left.name
      const rightValue =
        sortMethod === 'friendCode' ? right.friendCode : right.name
      const comparison = leftValue.localeCompare(rightValue, locale, {
        numeric: true,
        sensitivity: 'base'
      })

      return sortDirection === 'ascending' ? comparison : -comparison
    })
}
