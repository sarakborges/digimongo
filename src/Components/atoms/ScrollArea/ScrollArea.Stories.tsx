import type { Meta, StoryObj } from '@storybook/react-vite'

import { ScrollArea } from '@/Components/atoms/ScrollArea/Index'

const meta = {
  title: 'Components/atoms/ScrollArea',
  component: ScrollArea,
  tags: ['autodocs']
} satisfies Meta<typeof ScrollArea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: 'Scrollable content'
  }
}
