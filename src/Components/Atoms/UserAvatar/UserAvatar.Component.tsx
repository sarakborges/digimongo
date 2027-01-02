import { FaUser } from 'react-icons/fa6'

import '@/Components/Atoms/UserAvatar/UserAvatar.Style.css'
import type { UserAvatarProps } from '@/Components/Atoms/UserAvatar/UserAvatar.Type'

export function UserAvatar({ variant = 'subtle' }: UserAvatarProps) {
  return (
    <span className="user-avatar" data-variant={variant}>
      <FaUser aria-hidden="true" />
    </span>
  )
}
