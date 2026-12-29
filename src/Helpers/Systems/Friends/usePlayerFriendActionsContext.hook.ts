import { useContext } from 'react'

import { PlayerFriendActionsContext } from './PlayerFriendActionsContext.context'

export function usePlayerFriendActionsContext() {
  const context = useContext(PlayerFriendActionsContext)

  if (!context) {
    throw new Error(
      'usePlayerFriendActionsContext must be used inside PlayerFriendActionsContext.Provider'
    )
  }

  return context
}
