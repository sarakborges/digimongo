import type { ComponentProps } from 'react'

import { GameSwipePages } from './GameSwipePages.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GameSwipePages',
  component: GameSwipePages,
  tags: ['autodocs']
} satisfies Meta<typeof GameSwipePages>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    items: ['collection', 'friends'],
    activeIndex: 0,
    getKey: (item: string) => item,
    pageStyle: { transform: 'translate3d(0, 0, 0)' },
    interactionState: 'dragging',
    onTransitionEnd: () => undefined,
    renderPage: (item: string) => <div>{item}</div>
  } as unknown as ComponentProps<typeof GameSwipePages>
}
