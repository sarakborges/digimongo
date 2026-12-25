import type { OnboardingFrameProps } from './OnboardingFrame.type'

import './OnboardingFrame.style.css'

export function OnboardingFrame({ children }: OnboardingFrameProps) {
  return <section className="onboarding-frame">{children}</section>
}
