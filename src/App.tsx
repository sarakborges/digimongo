import { useAppAuthentication } from './Helpers/Systems/Authentication'

import { GameViewport } from './Components/templates/GameViewport/Index'
import { Authentication } from './Components/pages/Authentication'
import { Game } from './Components/pages/Game'
import { PreAuthenticationOnboarding } from './Components/pages/PreAuthenticationOnboarding'

export function App() {
  const {
    isAuthenticated,
    isCheckingSession,
    isAuthenticationVisible,
    initialAuthenticationMode,
    beginAuthentication,
    storeSession,
    clearSession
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
        <Game onLogout={clearSession} />
      )}
    </GameViewport>
  )
}
