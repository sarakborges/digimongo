import { WorldPointScreenHeader } from './WorldPointScreenHeader.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/WorldPointScreenHeader',
  component: WorldPointScreenHeader,
  tags: ['autodocs']
} satisfies Meta<typeof WorldPointScreenHeader>

export default meta
type Story = StoryObj<typeof meta>

export const AccessPoint: Story = {
  args: {
    accent: 'blue',
    name: 'Central Access Point'
  }
}

export const UnavailableAccessPoint: Story = {
  args: {
    accent: 'lilac',
    name: 'Temporarily unavailable access point'
  }
}

export const Dungeon: Story = {
  args: {
    accent: 'yellow',
    name: 'Digital Dungeon'
  }
}
