import type { Meta, StoryObj } from '@storybook/react-vite'

import { ProgressBar } from '@/DesignSystem/ProgressBar/Index'

const meta = {
  title: 'DesignSystem/ProgressBar',
  component: ProgressBar,
  tags: ['autodocs']
} satisfies Meta<typeof ProgressBar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: 'Experience',
    value: 25,
    max: 100,
    progress: 0.25
  }
}

export const Complete: Story = {
  args: {
    label: 'Experience',
    value: 100,
    max: 100,
    progress: 1
  }
}
