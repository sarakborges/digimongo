import '@/Components/templates/OnboardingFrame/OnboardingFrame.style.css'
import type { OnboardingFrameProps } from '@/Components/templates/OnboardingFrame/OnboardingFrame.type'

export function OnboardingFrame({ children }: OnboardingFrameProps) {
  return <section className="onboarding-frame">{children}</section>
}
