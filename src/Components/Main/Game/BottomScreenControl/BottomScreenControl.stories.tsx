import { FaXmark } from 'react-icons/fa6'

import { BottomScreenControl } from './BottomScreenControl.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/BottomScreenControl',
  component: BottomScreenControl,
  tags: ['autodocs']
} satisfies Meta<typeof BottomScreenControl>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    icon: <FaXmark aria-hidden="true" />,
    ariaLabel: 'Close screen',
    onClick: () => undefined
  }
}
