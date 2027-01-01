import { Modal } from '@/DesignSystem/Modal/Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Design System/Modal',
  component: Modal,
  tags: ['autodocs']
} satisfies Meta<typeof Modal>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: 'Sample label',
    children: 'Sample content'
  }
}

export const LevelUp: Story = {
  args: {
    label: 'Level up',
    variant: 'level-up',
    children: 'Level 10'
  }
}
