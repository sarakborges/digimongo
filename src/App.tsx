import { useAppAuthentication } from './Helpers/Systems/Authentication/Index'

import { GameViewport } from './Components/templates/GameViewport/Index'
import { Authentication } from './Components/pages/Authentication/Index'
import { Game } from './Components/pages/Game/Index'
import { PreAuthenticationOnboarding } from './Components/pages/PreAuthenticationOnboarding/Index'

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
