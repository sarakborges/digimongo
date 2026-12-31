import type { Meta, StoryObj } from '@storybook/react-vite'

import { MainMenuButton } from '@/Components/atoms/MainMenuButton'

const meta = {
  title: 'Components/atoms/MainMenuButton',
  component: MainMenuButton,
  tags: ['autodocs']
} satisfies Meta<typeof MainMenuButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onClick: () => undefined
  }
}
