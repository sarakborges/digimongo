import { TabBar } from './TabBar.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/TabBar',
  component: TabBar,
  tags: ['autodocs']
} satisfies Meta<typeof TabBar>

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
