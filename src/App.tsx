import { useAppAuthentication } from '@/Helpers/Systems/Authentication/Index'

import { Authentication } from '@/Components/Pages/Authentication/Index'
import { Game } from '@/Components/Pages/Game/Index'
import { PreAuthenticationOnboarding } from '@/Components/Pages/PreAuthenticationOnboarding/Index'
import { GameViewport } from '@/Components/Templates/GameViewport/Index'

export function App() {
  const {
    isAuthenticated,
    isCheckingSession,
    isAuthenticationVisible,
    initialAuthenticationMode,
    beginAuthentication,
    storeSession
  } = useAppAuthentication()

  if (isCheckingSession) return null

  return (
    <GameViewport>
      {!isAuthenticated ? (
        isAuthenticationVisible ? (
          <Authentication
            initialMode={initialAuthenticationMode}
            onAuthenticated={storeSession}
          />
        ) : (
          <PreAuthenticationOnboarding onComplete={beginAuthentication} />
        )
      ) : (
        <Game />
      )}
    </GameViewport>
  )
}
