import { useContext } from 'react'

import { PlayerFriendsContext } from './PlayerFriendsContext.context'

export function usePlayerFriendsContext() {
  const context = useContext(PlayerFriendsContext)

  if (!context) {
    throw new Error(
      'usePlayerFriendsContext must be used inside PlayerFriendsContext.Provider'
    )
  }

  return context
}
