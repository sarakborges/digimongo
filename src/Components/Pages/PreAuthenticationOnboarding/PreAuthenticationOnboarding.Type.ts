import type { AuthenticationMode } from '@/Helpers/Authentication/Authenticate.Helper'

export type PreAuthenticationOnboardingProps = {
  onComplete: (mode: AuthenticationMode) => void
}
