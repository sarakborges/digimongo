import type { ComponentProps } from 'react'

import { ScrollArea } from './ScrollArea.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/atoms/ScrollArea/ScrollArea',
  component: ScrollArea,
  tags: ['autodocs']
} satisfies Meta<typeof ScrollArea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: 'Sample content'
  } as unknown as ComponentProps<typeof ScrollArea>
}
