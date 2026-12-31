import type { Meta, StoryObj } from '@storybook/react-vite'

import { Onboarding } from '@/Components/pages/Onboarding/Onboarding.component'

const meta = {
  title: 'Components/pages/Onboarding',
  component: Onboarding,
  tags: ['autodocs']
} satisfies Meta<typeof Onboarding>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onProfileCreated: async () => undefined
  }
}
