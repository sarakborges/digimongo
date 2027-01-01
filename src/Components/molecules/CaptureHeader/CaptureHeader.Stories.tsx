import type { Meta, StoryObj } from '@storybook/react-vite'

import { CaptureHeader } from '@/Components/molecules/CaptureHeader/Index'

const meta = {
  title: 'Components/molecules/CaptureHeader',
  component: CaptureHeader,
  tags: ['autodocs']
} satisfies Meta<typeof CaptureHeader>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    name: 'Agumon',
    cp: 125,
    showExit: true,
    onExit: () => undefined
  }
}
