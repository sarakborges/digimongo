import type { Meta, StoryObj } from '@storybook/react-vite'

import { ListItem } from '@/DesignSystem/ListItem/Index'

const meta = {
  title: 'Design System/ListItem',
  component: ListItem,
  tags: ['autodocs']
} satisfies Meta<typeof ListItem>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    leading: 'Icon',
    content: (
      <>
        <strong data-slot="title">Sample title</strong>
        <span data-slot="description">Sample description</span>
      </>
    ),
    trailing: 'Meta'
  }
}

export const Compact: Story = {
  args: {
    density: 'compact',
    leading: 'Icon',
    content: <strong data-slot="title">Digital energy</strong>,
    trailing: '100'
  }
}

export const Interactive: Story = {
  args: {
    leading: 'Icon',
    content: <strong data-slot="title">Agumon</strong>,
    onClick: () => undefined
  }
}
