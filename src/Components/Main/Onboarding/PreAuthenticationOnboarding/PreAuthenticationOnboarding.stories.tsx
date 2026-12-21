import type { ComponentProps } from 'react'

import { PreAuthenticationOnboarding } from './PreAuthenticationOnboarding.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Onboarding/PreAuthenticationOnboarding/PreAuthenticationOnboarding',
  component: PreAuthenticationOnboarding,
  tags: ['autodocs']
} satisfies Meta<typeof PreAuthenticationOnboarding>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onComplete: () => undefined
  } as unknown as ComponentProps<typeof PreAuthenticationOnboarding>
}
