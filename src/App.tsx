import { GameViewport } from './Components/Global/GameViewport'
import { Authentication } from './Components/Main/Authentication'
import { Game } from './Components/Main/Game'
import { PreAuthenticationOnboarding } from './Components/Main/Onboarding'

import { useAppAuthentication } from './Helpers/Systems/Authentication'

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
