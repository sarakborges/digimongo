import { createContext } from 'react'

import type { PlayerFriendsContextValue } from './PlayerFriendsContext.type'

export const PlayerFriendsContext =
  createContext<PlayerFriendsContextValue | null>(null)
