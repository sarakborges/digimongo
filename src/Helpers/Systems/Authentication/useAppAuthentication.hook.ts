import { useCallback, useEffect, useState } from 'react'

import type {
  AuthSession,
  AuthenticationMode
} from '../../Authentication/authenticate.helper'
import { persistPlayerSession } from '../../Authentication/persistPlayerSession.helper'
import { refreshStoredPlayerSessionIfExpiring } from '../../Authentication/refreshStoredPlayerSessionIfExpiring.helper'
import { restorePlayerSession } from '../../Authentication/restorePlayerSession.helper'
import { PLAYER_CLOUD_SESSION_EXPIRES_AT_STORAGE_KEY } from '../PlayerCloud/PlayerCloud.constants'
import {
  PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY,
  PLAYER_CLOUD_TOKEN_STORAGE_KEY,
  clearLegacyPlayerStorage,
  resetPlayerCloudSession
} from '../PlayerCloud/playerCloudStore.helper'

export function useAppAuthentication() {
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
    persistPlayerSession(session)
    setIsAuthenticationVisible(false)
    setIsAuthenticated(true)
  }, [])

  const clearSession = useCallback(() => {
    resetPlayerCloudSession()
    window.localStorage.removeItem(PLAYER_CLOUD_TOKEN_STORAGE_KEY)
    window.localStorage.removeItem(PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY)
    window.localStorage.removeItem(PLAYER_CLOUD_SESSION_EXPIRES_AT_STORAGE_KEY)
    setInitialAuthenticationMode('login')
    setIsAuthenticationVisible(false)
    setIsAuthenticated(false)
  }, [])

  const refreshSessionIfExpiring = useCallback(async () => {
    if (document.visibilityState !== 'visible') return

    try {
      const refreshed = await refreshStoredPlayerSessionIfExpiring()

      if (!refreshed) clearSession()
    } catch (error) {
      console.error('Could not refresh the authenticated session.', error)
    }
  }, [clearSession])

  useEffect(() => {
    let active = true

    const initialize = async () => {
      const result = await restorePlayerSession()

      if (!active) return
      if (result.session) storeSession(result.session)
      else if (result.shouldClear) clearSession()
      else if (result.isAuthenticated) setIsAuthenticated(true)
    }

    void initialize().finally(() => {
      if (active) setIsCheckingSession(false)
    })

    return () => {
      active = false
    }
  }, [clearSession, storeSession])

  useEffect(() => {
    if (!isAuthenticated) return

    void refreshSessionIfExpiring()

    const interval = window.setInterval(refreshSessionIfExpiring, 30_000)

    window.addEventListener('focus', refreshSessionIfExpiring)
    window.addEventListener('pageshow', refreshSessionIfExpiring)
    document.addEventListener('visibilitychange', refreshSessionIfExpiring)

    return () => {
      window.clearInterval(interval)
      window.removeEventListener('focus', refreshSessionIfExpiring)
      window.removeEventListener('pageshow', refreshSessionIfExpiring)
      document.removeEventListener(
        'visibilitychange',
        refreshSessionIfExpiring
      )
    }
  }, [isAuthenticated, refreshSessionIfExpiring])

  return {
    isAuthenticated,
    isCheckingSession,
    isAuthenticationVisible,
    initialAuthenticationMode,
    beginAuthentication,
    storeSession,
    clearSession
  }
}
