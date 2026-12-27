import '@/Components/Main/Onboarding/OnboardingFrame/OnboardingFrame.style.css'
import type { OnboardingFrameProps } from '@/Components/Main/Onboarding/OnboardingFrame/OnboardingFrame.type'

export function OnboardingFrame({ children }: OnboardingFrameProps) {
  return <section className="onboarding-frame">{children}</section>
}
