import { RequestOverlay } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/organisms/RequestOverlay',
  component: RequestOverlay,
  tags: ['autodocs']
} satisfies Meta<typeof RequestOverlay>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
