import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { ScreenTransition } from '@/Components/templates/ScreenTransition/ScreenTransition.component'

const meta = {
  title: 'Components/templates/ScreenTransition/ScreenTransition',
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
