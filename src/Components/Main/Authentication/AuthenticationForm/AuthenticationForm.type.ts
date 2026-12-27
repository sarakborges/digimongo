import type { AuthenticationMode } from '../../../../Helpers/Authentication/authenticate.helper'

export type AuthenticationFormProps = {
  mode: AuthenticationMode
  message: string
  isLoading: boolean
  onSubmit: (email: string, password: string) => void
  onToggleMode: () => void
}
