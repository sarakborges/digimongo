import type { AuthenticationMode } from '../../../../Helpers/Authentication/authenticate.helper'

export type PreAuthenticationOnboardingProps = {
  onComplete: (mode: AuthenticationMode) => void
}
