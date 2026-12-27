import type { FormEvent } from 'react'
import { useState } from 'react'

import { getTexts } from '@/Helpers/Language'

import { Button } from '@/DesignSystem/Button'
import { Input } from '@/DesignSystem/Input'

import '@/Components/Main/Authentication/AuthenticationForm/AuthenticationForm.style.css'
import type { AuthenticationFormProps } from '@/Components/Main/Authentication/AuthenticationForm/AuthenticationForm.type'

export function AuthenticationForm({
  mode,
  message,
  isLoading,
  onSubmit,
  onToggleMode
}: AuthenticationFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSubmit(email, password)
  }

  return (
    <form className="authentication-form" onSubmit={submit}>
      <h1 data-slot="title">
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
          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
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
        <Button
          type="submit"
          fullWidth
          disabled={isLoading}
          aria-busy={isLoading}
        >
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
          fullWidth
          variant="secondary"
          onClick={onToggleMode}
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
  )
}
