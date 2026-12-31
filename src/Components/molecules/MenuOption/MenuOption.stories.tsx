import type { ComponentProps } from 'react'

import { MenuOption } from './MenuOption.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/molecules/MenuOption',
  component: MenuOption,
  tags: ['autodocs']
} satisfies Meta<typeof MenuOption>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: 'Sample title',
    description: 'A small reptilian Digimon with a brave personality.',
    icon: 'Sample content',
    onClick: () => undefined
  } as unknown as ComponentProps<typeof MenuOption>
}
