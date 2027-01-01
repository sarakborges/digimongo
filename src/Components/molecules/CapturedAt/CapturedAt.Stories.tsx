import type { Meta, StoryObj } from '@storybook/react-vite'

import { CapturedAt } from '@/Components/molecules/CapturedAt/Index'

const meta = {
  title: 'Components/molecules/CapturedAt',
  component: CapturedAt,
  tags: ['autodocs']
} satisfies Meta<typeof CapturedAt>

export default meta
type Story = StoryObj<typeof meta>

export const WithCity: Story = {
  args: {
    capturedAt: Date.UTC(2025, 0, 15, 12),
    city: 'Porto Alegre'
  }
}

export const UnknownCity: Story = {
  args: {
    capturedAt: Date.UTC(2025, 0, 15, 12)
  }
}
