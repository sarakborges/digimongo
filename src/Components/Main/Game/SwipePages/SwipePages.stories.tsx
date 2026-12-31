import { SwipePages } from './SwipePages.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/SwipePages',
  component: SwipePages,
  tags: ['autodocs']
} satisfies Meta<typeof SwipePages>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    items: ['collection', 'friends'],
    activeIndex: 0,
    pageStyle: {
      transform: 'translate3d(0, 0, 0)'
    },
    onTransitionEnd: () => undefined,
    renderPage: (item) => <div>{String(item)}</div>
  }
}
