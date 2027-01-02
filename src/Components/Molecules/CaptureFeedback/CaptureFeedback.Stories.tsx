import { CaptureFeedback } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/molecules/CaptureFeedback',
  component: CaptureFeedback,
  tags: ['autodocs']
} satisfies Meta<typeof CaptureFeedback>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    id: 1,
    type: 'success'
  }
}
