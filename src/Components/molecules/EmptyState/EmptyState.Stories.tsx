import type { Meta, StoryObj } from '@storybook/react-vite'

import { EmptyState } from '@/Components/molecules/EmptyState/Index'

const meta = {
  title: 'Components/molecules/EmptyState',
  component: EmptyState,
  tags: ['autodocs']
} satisfies Meta<typeof EmptyState>

export default meta
type Story = StoryObj<typeof meta>

export const Empty: Story = {
  args: {
    title: 'No items yet',
    description: 'Items collected during the game will appear here.'
  }
}

export const NoResults: Story = {
  args: {
    title: 'No results found',
    description: 'Try changing the search or filters.',
    state: 'no-results'
  }
}
