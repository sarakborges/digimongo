import type { ReactNode } from 'react'

export type FriendListItemProps = {
  name: string
  friendCode: string
  onClick?: () => void
  status?: ReactNode
  actions?: ReactNode
}
