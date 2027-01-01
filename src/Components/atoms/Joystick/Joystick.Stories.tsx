import type { Meta, StoryObj } from '@storybook/react-vite'

import { Joystick } from '@/Components/atoms/Joystick/Index'

const meta = {
  title: 'Components/atoms/Joystick',
  component: Joystick,
  tags: ['autodocs']
} satisfies Meta<typeof Joystick>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onInputChange: () => undefined
  }
}
