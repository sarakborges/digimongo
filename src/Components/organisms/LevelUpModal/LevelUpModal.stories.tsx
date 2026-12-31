import type { Meta, StoryObj } from '@storybook/react-vite'

import { LevelUpModal } from '@/Components/organisms/LevelUpModal'

const meta = {
  title: 'Components/organisms/LevelUpModal',
  component: LevelUpModal,
  tags: ['autodocs']
} satisfies Meta<typeof LevelUpModal>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    level: 3,
    onClose: () => undefined
  }
}
