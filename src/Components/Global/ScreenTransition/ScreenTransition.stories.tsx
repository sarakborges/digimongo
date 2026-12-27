import type { ComponentProps } from 'react'

import { ScreenTransition } from '@/Components/Global/ScreenTransition/ScreenTransition.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Global/ScreenTransition/ScreenTransition',
  component: ScreenTransition,
  tags: ['autodocs']
} satisfies Meta<typeof ScreenTransition>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    transitionKey: 1,
    onTransitionEnd: () => undefined
  } as unknown as ComponentProps<typeof ScreenTransition>
}
