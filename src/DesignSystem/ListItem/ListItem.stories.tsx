import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { ListItem } from '@/DesignSystem/ListItem'

const meta = {
  title: 'Design System/ListItem/ListItem',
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
  } as unknown as ComponentProps<typeof ListItem>
}
