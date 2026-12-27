import type { ComponentProps } from 'react'

import { CaptureScreenHeader } from '@/Components/Main/Game/CaptureScreenHeader/CaptureScreenHeader.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/CaptureScreenHeader/CaptureScreenHeader',
  component: CaptureScreenHeader,
  tags: ['autodocs']
} satisfies Meta<typeof CaptureScreenHeader>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    name: 'Agumon',
    cp: 125,
    showExit: true,
    onExit: () => undefined
  } as unknown as ComponentProps<typeof CaptureScreenHeader>
}
