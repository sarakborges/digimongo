import type { ComponentProps } from 'react'

import { Joystick } from './Joystick.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/Joystick/Joystick',
  component: Joystick,
  tags: ['autodocs']
} satisfies Meta<typeof Joystick>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onInputChange: () => undefined
  } as unknown as ComponentProps<typeof Joystick>
}
