import { useState, type FormEvent } from 'react'

import { Button } from '../../../DesignSystem/Button'
import { Input } from '../../../DesignSystem/Input'

import './Authentication.style.css'

type AuthenticationProps = {
  onAuthenticated: (session: {
    access_token: string
    refresh_token: string
  }) => void
}

const API_URL = (import.meta.env.VITE_ACCESS_POINTS_API_URL ?? '').replace(
  /\/+$/,
  ''
)

export function Authentication({ onAuthenticated }: AuthenticationProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const passwordAutoComplete =
    mode === 'login' ? 'current-password' : 'new-password'
  const submitLabel = isLoading
    ? 'Aguarde...'
    : mode === 'login'
      ? 'Entrar'
      : 'Criar conta'

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')
    setIsLoading(true)

    try {
      const response = await fetch(API_URL + '/api/auth/' + mode, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Não foi possível autenticar.')
      }

      if (!data.access_token || !data.refresh_token) {
        setMessage('Conta criada. Confirme seu e-mail e entre na sua conta.')
        setMode('login')
        return
      }

      onAuthenticated(data)
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : 'Erro de autenticação.'
      )
    } finally {
      setIsLoading(false)
    }
  }

  function toggleMode() {
    const nextMode = mode === 'login' ? 'register' : 'login'
    setMode(nextMode)
    setMessage('')
  }

  return (
    <main className="authentication-screen">
      <form className="authentication-form" onSubmit={submit}>
        <h1>{mode === 'login' ? 'Entrar no Digimongo' : 'Criar conta'}</h1>

        <div className="authentication-fields">
          <Input
            id="authentication-email"
            label="E-mail"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <Input
            id="authentication-password"
            label="Senha"
            type="password"
            autoComplete={passwordAutoComplete}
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
            className="authentication-submit"
            disabled={isLoading}
            aria-busy={isLoading}
          >
            {submitLabel}
          </Button>
          <Button type="button" variant="secondary" onClick={toggleMode}>
            {mode === 'login' ? 'Ainda não tenho conta' : 'Já tenho uma conta'}
          </Button>
        </div>
      </form>
    </main>
  )
}
