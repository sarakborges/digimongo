import type { Meta, StoryObj } from '@storybook/react-vite'

import { WorkInProgress } from '@/Components/atoms/WorkInProgress/Index'

const meta = {
  title: 'Components/atoms/WorkInProgress',
  component: WorkInProgress,
  tags: ['autodocs']
} satisfies Meta<typeof WorkInProgress>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
