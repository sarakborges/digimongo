import type { Meta, StoryObj } from '@storybook/react-vite'

import { MenuOption } from '@/Components/molecules/MenuOption/Index'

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
  }
}
