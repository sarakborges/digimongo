import type { Meta, StoryObj } from '@storybook/react-vite'

import { RequestOverlay } from '@/Components/organisms/RequestOverlay/Index'

const meta = {
  title: 'Components/organisms/RequestOverlay',
  component: RequestOverlay,
  tags: ['autodocs']
} satisfies Meta<typeof RequestOverlay>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
