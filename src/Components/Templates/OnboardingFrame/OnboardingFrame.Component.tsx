import type { OnboardingFrameProps } from './OnboardingFrame.Type'

import './OnboardingFrame.Style.css'

export function OnboardingFrame({ children }: OnboardingFrameProps) {
  return <section className="onboarding-frame">{children}</section>
}
