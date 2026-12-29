import { createContext } from 'react'

import type { PlayerFriendProfileContextValue } from './PlayerFriendProfileContext.type'

export const PlayerFriendProfileContext =
  createContext<PlayerFriendProfileContextValue | null>(null)
