import { useState } from 'react'

import { AuthenticationForm } from './AuthenticationForm'

import {
  type AuthSession,
  type AuthenticationMode,
  authenticatePlayer
} from '../../../Helpers/Authentication/authenticate.helper'
import { getTexts } from '../../../Helpers/Language'

import './Authentication.style.css'

type AuthenticationProps = {
  onAuthenticated: (session: AuthSession) => void
}

export function Authentication({ onAuthenticated }: AuthenticationProps) {
  const [mode, setMode] = useState<AuthenticationMode>('login')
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
    <main className="authentication-screen game-screen-surface">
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
