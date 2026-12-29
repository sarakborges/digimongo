import { createContext } from 'react'

import type { PlayerFriendActionsContextValue } from './PlayerFriendActionsContext.type'

export const PlayerFriendActionsContext =
  createContext<PlayerFriendActionsContextValue | null>(null)
