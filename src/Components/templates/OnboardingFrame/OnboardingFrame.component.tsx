import '@/Components/pages/OnboardingFrame/OnboardingFrame.style.css'
import type { OnboardingFrameProps } from '@/Components/pages/OnboardingFrame/OnboardingFrame.type'

export function OnboardingFrame({ children }: OnboardingFrameProps) {
  return <section className="onboarding-frame">{children}</section>
}
