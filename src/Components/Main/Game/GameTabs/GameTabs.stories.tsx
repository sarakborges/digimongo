import { GameTabs } from './GameTabs.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GameTabs',
  component: GameTabs,
  tags: ['autodocs']
} satisfies Meta<typeof GameTabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    activeTab: 'first',
    tabs: [
      { value: 'first', label: 'First' },
      { value: 'second', label: 'Second' }
    ],
    onChange: () => undefined
  }
}
