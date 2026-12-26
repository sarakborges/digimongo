import type { ReactNode } from 'react'

export type PlayerFriendListItemProps = {
  name: string
  friendCode: string
  ariaLabel?: string
  onClick?: () => void
  status?: ReactNode
  actions?: ReactNode
}
