import '@/Components/templates/OnboardingFrame/OnboardingFrame.Style.css'
import type { OnboardingFrameProps } from '@/Components/templates/OnboardingFrame/OnboardingFrame.Type'

export function OnboardingFrame({ children }: OnboardingFrameProps) {
  return <section className="onboarding-frame">{children}</section>
}
