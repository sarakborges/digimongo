import { WorldPointScreenHeader } from './WorldPointScreenHeader.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/WorldPointScreenHeader',
  component: WorldPointScreenHeader,
  tags: ['autodocs']
} satisfies Meta<typeof WorldPointScreenHeader>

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
