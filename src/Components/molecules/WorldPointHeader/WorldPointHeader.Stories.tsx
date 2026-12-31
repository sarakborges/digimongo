import { WorldPointHeader } from './WorldPointHeader.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/molecules/WorldPointHeader',
  component: WorldPointHeader,
  tags: ['autodocs']
} satisfies Meta<typeof WorldPointHeader>

export default meta
type Story = StoryObj<typeof meta>

export const Blue: Story = {
  args: {
    accent: 'blue',
    name: 'Access Point'
  }
}

export const Yellow: Story = {
  args: {
    accent: 'yellow',
    name: 'Training Point'
  }
}

export const Lilac: Story = {
  args: {
    accent: 'lilac',
    name: 'Dungeon'
  }
}
