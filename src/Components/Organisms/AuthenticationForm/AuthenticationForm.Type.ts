import type { AuthenticationMode } from '@/Helpers/Authentication/Authenticate.Helper'

export type AuthenticationFormProps = {
  mode: AuthenticationMode
  message: string
  isLoading: boolean
  onSubmit: (email: string, password: string) => void
  onToggleMode: () => void
}
