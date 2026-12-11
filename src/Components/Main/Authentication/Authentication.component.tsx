import type { FormEvent } from 'react'
import { useState } from 'react'

import { Button } from '../../../DesignSystem/Button'
import { Input } from '../../../DesignSystem/Input'
import {
  authenticatePlayer,
  type AuthSession
} from '../../../Helpers/Authentication/authenticate.helper'
import { getTexts } from '../../../Helpers/Language'

import './Authentication.style.css'

type AuthenticationProps = {
  onAuthenticated: (session: AuthSession) => void
}

export function Authentication({ onAuthenticated }: AuthenticationProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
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
    setMode(mode === 'login' ? 'register' : 'login')
    setMessage('')
  }

  return (
    <main className="authentication-screen">
      <form className="authentication-form" onSubmit={submit}>
        <h1>
          {getTexts(
            mode === 'login'
              ? 'AUTHENTICATION_LOGIN_TITLE'
              : 'AUTHENTICATION_REGISTER_TITLE'
          )}
        </h1>

        <div className="authentication-fields">
          <Input
            id="authentication-email"
            label={getTexts('AUTHENTICATION_EMAIL_LABEL')}
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <Input
            id="authentication-password"
            label={getTexts('AUTHENTICATION_PASSWORD_LABEL')}
            type="password"
            autoComplete={
              mode === 'login' ? 'current-password' : 'new-password'
            }
            minLength={8}
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>

        {message && (
          <p className="authentication-message" role="alert">
            {message}
          </p>
        )}

        <div className="authentication-actions">
          <Button type="submit" disabled={isLoading} aria-busy={isLoading}>
            {getTexts(
              isLoading
                ? 'AUTHENTICATION_LOADING'
                : mode === 'login'
                  ? 'AUTHENTICATION_LOGIN_ACTION'
                  : 'AUTHENTICATION_REGISTER_ACTION'
            )}
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={toggleMode}
            disabled={isLoading}
          >
            {getTexts(
              mode === 'login'
                ? 'AUTHENTICATION_SHOW_REGISTER'
                : 'AUTHENTICATION_SHOW_LOGIN'
            )}
          </Button>
        </div>
      </form>
    </main>
  )
}
