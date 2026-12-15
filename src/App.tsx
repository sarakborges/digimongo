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
import { PreAuthenticationOnboarding } from './Components/Main/Onboarding'

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isCheckingSession, setIsCheckingSession] = useState(true)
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
      let accessTokenCheckFailed = false

      if (accessToken) {
        try {
          const response = await fetch(
            getPlayerCloudApiBaseUrl() + '/api/players/state',
            {
              headers: { Authorization: 'Bearer ' + accessToken }
            }
          )

          if (response.ok) {
            if (active) setIsAuthenticated(true)
            return
          }
        } catch (error) {
          accessTokenCheckFailed = true
          console.error('Could not validate the stored player session.', error)
        }
      }

      const refreshed = await refreshSession().catch((error) => {
        console.error('Could not refresh the stored player session.', error)
        return null
      })

      if (!active) return
      if (refreshed) return

      if ((refreshed === null || accessTokenCheckFailed) && accessToken) {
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
