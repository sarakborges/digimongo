import { useState } from 'react'

import {
  type AuthenticationMode,
  authenticatePlayer
} from '@/Helpers/Authentication/authenticate.helper'
import { getTexts } from '@/Helpers/Language'

import '@/Components/pages/Authentication/Authentication.style.css'
import type { AuthenticationProps } from '@/Components/pages/Authentication/Authentication.type'
import { AuthenticationForm } from '@/Components/organisms/AuthenticationForm/Index'
import { ScreenBackdrop } from '@/Components/atoms/ScreenBackdrop/Index'

export function Authentication({
  initialMode = 'login',
  onAuthenticated
}: AuthenticationProps) {
  const [mode, setMode] = useState<AuthenticationMode>(initialMode)
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  async function submit(email: string, password: string) {
    setMessage('')
    setIsLoading(true)

    try {
      const session = await authenticatePlayer(mode, email, password)

      if (!session) {
        setMessage(getTexts('AUTHENTICATION_CONFIRM_EMAIL'))
        setMode('login')
        return
      }

      onAuthenticated(session)
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : ''
      setMessage(errorMessage || getTexts('AUTHENTICATION_ERROR'))
    } finally {
      setIsLoading(false)
    }
  }

  function toggleMode() {
    setMode((currentMode) => (currentMode === 'login' ? 'register' : 'login'))
    setMessage('')
  }

  return (
    <main className="authentication-screen">
      <ScreenBackdrop />
      <AuthenticationForm
        mode={mode}
        message={message}
        isLoading={isLoading}
        onSubmit={submit}
        onToggleMode={toggleMode}
      />
    </main>
  )
}
