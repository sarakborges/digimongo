import { ScreenTransition } from './ScreenTransition.Component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/templates/ScreenTransition',
  component: ScreenTransition,
  tags: ['autodocs']
} satisfies Meta<typeof ScreenTransition>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    transitionKey: 1,
    onTransitionEnd: () => undefined
  }
}
