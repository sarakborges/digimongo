import { useCallback, useEffect, useState } from 'react'

import type {
  AuthSession,
  AuthenticationMode
} from './Helpers/Authentication/authenticate.helper'
import {
  PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY,
  PLAYER_CLOUD_TOKEN_STORAGE_KEY,
  clearLegacyPlayerStorage,
  getPlayerCloudApiBaseUrl,
  resetPlayerCloudSession
} from './Helpers/Systems/PlayerCloud/playerCloudStore.helper'

import { GameViewport } from './Components/Global/GameViewport'
import { Authentication } from './Components/Main/Authentication'
import { Game } from './Components/Main/Game'
import { LoadingScreen } from './Components/Main/Game/LoadingScreen'
import { PreAuthenticationOnboarding } from './Components/Main/Onboarding'

function isAccessTokenExpiring(accessToken: string) {
  try {
    const payload = accessToken.split('.')[1]
    if (!payload) return true

    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/')
    const paddedBase64 = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=')
    const binary = window.atob(paddedBase64)
    const bytes = Uint8Array.from(binary, (character) =>
      character.charCodeAt(0)
    )
    const claims = JSON.parse(new TextDecoder().decode(bytes)) as {
      exp?: unknown
    }

    return (
      typeof claims.exp !== 'number' ||
      claims.exp * 1000 <= Date.now() + 60 * 1000
    )
  } catch {
    return true
  }
}

function hasStoredPlayerSession() {
  const accessToken = window.localStorage.getItem(
    PLAYER_CLOUD_TOKEN_STORAGE_KEY
  )
  const refreshToken = window.localStorage.getItem(
    PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY
  )

  return Boolean(accessToken || refreshToken)
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isCheckingSession, setIsCheckingSession] = useState(
    hasStoredPlayerSession
  )
  const [isAuthenticationVisible, setIsAuthenticationVisible] = useState(false)
  const [initialAuthenticationMode, setInitialAuthenticationMode] =
    useState<AuthenticationMode>('login')

  const beginAuthentication = useCallback((mode: AuthenticationMode) => {
    setInitialAuthenticationMode(mode)
    setIsAuthenticationVisible(true)
  }, [])

  const storeSession = useCallback((session: AuthSession) => {
    clearLegacyPlayerStorage()
    window.localStorage.setItem(
      PLAYER_CLOUD_TOKEN_STORAGE_KEY,
      session.access_token
    )
    window.localStorage.setItem(
      PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY,
      session.refresh_token
    )
    setIsAuthenticationVisible(false)
    setIsAuthenticated(true)
  }, [])

  const clearSession = useCallback(() => {
    resetPlayerCloudSession()
    window.localStorage.removeItem(PLAYER_CLOUD_TOKEN_STORAGE_KEY)
    window.localStorage.removeItem(PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY)
    setInitialAuthenticationMode('login')
    setIsAuthenticationVisible(false)
    setIsAuthenticated(false)
  }, [])

  const refreshSession = useCallback(async () => {
    const refreshToken = window.localStorage.getItem(
      PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY
    )
    if (!refreshToken) return false

    const response = await fetch(
      getPlayerCloudApiBaseUrl() + '/api/auth/refresh',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken })
      }
    )

    if (response.status === 400 || response.status === 401) return false
    if (!response.ok) throw new Error('Não foi possível renovar a sessão.')

    storeSession(await response.json())
    return true
  }, [storeSession])

  useEffect(() => {
    let active = true

    const initialize = async () => {
      const accessToken = window.localStorage.getItem(
        PLAYER_CLOUD_TOKEN_STORAGE_KEY
      )

      if (accessToken && !isAccessTokenExpiring(accessToken)) {
        if (active) setIsAuthenticated(true)
        return
      }

      const refreshed = await refreshSession().catch((error) => {
        console.error('Could not refresh the stored player session.', error)
        return null
      })

      if (!active) return
      if (refreshed) return

      if (refreshed === null && accessToken) {
        setIsAuthenticated(true)
        return
      }

      clearSession()
    }

    void initialize().finally(() => {
      if (active) setIsCheckingSession(false)
    })

    return () => {
      active = false
    }
  }, [clearSession, refreshSession])

  useEffect(() => {
    if (!isAuthenticated) return

    const interval = window.setInterval(
      () => {
        void refreshSession()
          .then((refreshed) => {
            if (!refreshed) clearSession()
          })
          .catch((error) => {
            console.error('Could not refresh the authenticated session.', error)
          })
      },
      45 * 60 * 1000
    )

    return () => {
      window.clearInterval(interval)
    }
  }, [clearSession, isAuthenticated, refreshSession])

  if (isCheckingSession) {
    return (
      <GameViewport>
        <LoadingScreen
          error=""
          locationReady={false}
          playerSessionReady={false}
          mapReady={false}
          pointsOfInterestReady={false}
          onRetry={() => undefined}
          onFinished={() => undefined}
        />
      </GameViewport>
    )
  }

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
