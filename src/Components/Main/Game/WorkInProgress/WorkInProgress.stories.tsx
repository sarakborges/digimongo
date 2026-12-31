import { WorkInProgress } from './WorkInProgress.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/WorkInProgress',
  component: WorkInProgress,
  tags: ['autodocs']
} satisfies Meta<typeof WorkInProgress>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
