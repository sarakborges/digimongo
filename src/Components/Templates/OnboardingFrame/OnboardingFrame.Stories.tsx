import { OnboardingFrame } from './OnboardingFrame.Component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/templates/OnboardingFrame',
  component: OnboardingFrame,
  tags: ['autodocs']
} satisfies Meta<typeof OnboardingFrame>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: 'Onboarding content'
  }
}
