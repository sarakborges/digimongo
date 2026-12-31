import type { Meta, StoryObj } from '@storybook/react-vite'

import { PreAuthenticationOnboarding } from '@/Components/pages/PreAuthenticationOnboarding/PreAuthenticationOnboarding.component'

const meta = {
  title: 'Components/pages/PreAuthenticationOnboarding',
  component: PreAuthenticationOnboarding,
  tags: ['autodocs']
} satisfies Meta<typeof PreAuthenticationOnboarding>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onComplete: () => undefined
  }
}
