import type { ComponentProps } from 'react'

import { OnboardingFrame } from './OnboardingFrame.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Onboarding/OnboardingFrame/OnboardingFrame',
  component: OnboardingFrame,
  tags: ['autodocs']
} satisfies Meta<typeof OnboardingFrame>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: 'Sample content'
  } as unknown as ComponentProps<typeof OnboardingFrame>
}
