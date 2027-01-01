import { GameViewport } from './GameViewport.Component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/templates/GameViewport',
  component: GameViewport,
  tags: ['autodocs']
} satisfies Meta<typeof GameViewport>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: 'Game viewport content'
  }
}
