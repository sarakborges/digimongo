import type { ReactNode } from 'react'

type OnboardingFrameProps = {
  children: ReactNode
}

export function OnboardingFrame({ children }: OnboardingFrameProps) {
  return <section className="onboarding-frame">{children}</section>
}
