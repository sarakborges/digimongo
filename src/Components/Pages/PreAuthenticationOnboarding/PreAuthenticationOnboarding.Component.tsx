import type { PreAuthenticationOnboardingProps } from './PreAuthenticationOnboarding.Type'

import { getTexts } from '@/Helpers/Language/Index'

import { Button } from '@/DesignSystem/Button/Index'

import { ScreenBackdrop } from '@/Components/Atoms/ScreenBackdrop/Index'
import { OnboardingFrame } from '@/Components/Templates/OnboardingFrame/Index'

import './PreAuthenticationOnboarding.Style.css'

export function PreAuthenticationOnboarding({
  onComplete
}: PreAuthenticationOnboardingProps) {
  return (
    <OnboardingFrame>
      <section className="pre-authentication-onboarding">
        <ScreenBackdrop />

        <div className="pre-authentication-onboarding-content">
          <h1 className="pre-authentication-onboarding-title">
            {getTexts('ONBOARDING_WELCOME_TITLE')}
          </h1>

          <div className="pre-authentication-onboarding-actions">
            <Button
              type="button"
              size="action-large"
              fullWidth
              onClick={() => onComplete('login')}
            >
              {getTexts('ONBOARDING_SIGN_IN')}
            </Button>
            <Button
              type="button"
              size="action-large"
              fullWidth
              variant="secondary"
              onClick={() => onComplete('register')}
            >
              {getTexts('ONBOARDING_CREATE_ACCOUNT')}
            </Button>
          </div>
        </div>
      </section>
    </OnboardingFrame>
  )
}
