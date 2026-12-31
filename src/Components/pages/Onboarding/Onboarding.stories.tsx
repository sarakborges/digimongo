import type { ComponentProps } from 'react'

import { Onboarding } from './Onboarding.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Onboarding/Onboarding',
  component: Onboarding,
  tags: ['autodocs']
} satisfies Meta<typeof Onboarding>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onProfileCreated: async () => undefined
  } as unknown as ComponentProps<typeof Onboarding>
}
