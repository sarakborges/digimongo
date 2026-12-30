import type { ComponentProps } from 'react'

import { GameSwipeTabPanel } from './GameSwipeTabPanel.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GameSwipeTabPanel/GameSwipeTabPanel',
  component: GameSwipeTabPanel,
  tags: ['autodocs']
} satisfies Meta<typeof GameSwipeTabPanel>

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
  } as unknown as ComponentProps<typeof GameSwipeTabPanel>
}
