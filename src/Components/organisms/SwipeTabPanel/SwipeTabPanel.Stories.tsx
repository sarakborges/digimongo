import type { Meta, StoryObj } from '@storybook/react-vite'

import { SwipeTabPanel } from '@/Components/organisms/SwipeTabPanel/Index'

const meta = {
  title: 'Components/organisms/SwipeTabPanel',
  component: SwipeTabPanel,
  tags: ['autodocs']
} satisfies Meta<typeof SwipeTabPanel>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    activeTab: 'first',
    tabs: [
      { value: 'first', label: 'First' },
      { value: 'second', label: 'Second' }
    ],
    onChange: () => undefined,
    renderPage: (tab) => <div>{tab}</div>
  }
}
