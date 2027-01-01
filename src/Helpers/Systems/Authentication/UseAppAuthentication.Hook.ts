import { useCallback, useEffect } from 'react'

import { useAppAuthenticationStore } from '@/Stores/AppAuthentication.Store'

import { refreshStoredPlayerSessionIfExpiring } from '@/Helpers/Authentication/RefreshStoredPlayerSessionIfExpiring.Helper'
import { restorePlayerSession } from '@/Helpers/Authentication/RestorePlayerSession.Helper'

export function useAppAuthentication() {
  const isAuthenticated = useAppAuthenticationStore(
    (state) => state.isAuthenticated
  )
  const isCheckingSession = useAppAuthenticationStore(
    (state) => state.isCheckingSession
  )
  const isAuthenticationVisible = useAppAuthenticationStore(
    (state) => state.isAuthenticationVisible
  )
  const initialAuthenticationMode = useAppAuthenticationStore(
    (state) => state.initialAuthenticationMode
  )
  const beginAuthentication = useAppAuthenticationStore(
    (state) => state.beginAuthentication
  )
  const storeSession = useAppAuthenticationStore((state) => state.storeSession)
  const clearSession = useAppAuthenticationStore((state) => state.clearSession)
  const setIsAuthenticated = useAppAuthenticationStore(
    (state) => state.setIsAuthenticated
  )
  const finishSessionCheck = useAppAuthenticationStore(
    (state) => state.finishSessionCheck
  )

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
      if (active) finishSessionCheck()
    })

    return () => {
      active = false
    }
  }, [clearSession, finishSessionCheck, setIsAuthenticated, storeSession])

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
      document.removeEventListener('visibilitychange', refreshSessionIfExpiring)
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
