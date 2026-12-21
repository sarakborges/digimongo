import type { ComponentProps } from 'react'

import { GameTabsSwipePages } from './GameTabsSwipePages.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GameTabs/GameTabsSwipePages',
  component: GameTabsSwipePages,
  tags: ['autodocs']
} satisfies Meta<typeof GameTabsSwipePages>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    activeTab: {},
    tabValues: [{}],
    pageStyle: {},
    interactionClass: 'Sample value',
    onTransitionEnd: () => undefined,
    renderTab: 'Sample content'
  } as unknown as ComponentProps<typeof GameTabsSwipePages>
}
