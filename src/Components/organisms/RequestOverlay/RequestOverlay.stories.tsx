import type { Meta, StoryObj } from '@storybook/react-vite'

import { RequestOverlay } from './RequestOverlay.component'

const meta = {
  title: 'Components/organisms/RequestOverlay/RequestOverlay',
  component: RequestOverlay,
  tags: ['autodocs']
} satisfies Meta<typeof RequestOverlay>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
