import { useContext } from 'react'

import { PlayerFriendProfileContext } from './PlayerFriendProfileContext.context'

export function usePlayerFriendProfileContext() {
  const context = useContext(PlayerFriendProfileContext)

  if (!context) {
    throw new Error(
      'usePlayerFriendProfileContext must be used inside PlayerFriendProfileContext.Provider'
    )
  }

  return context
}
