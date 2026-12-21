import type { ComponentProps } from 'react'

import { LevelUpModal } from './LevelUpModal.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/LevelUpModal/LevelUpModal',
  component: LevelUpModal,
  tags: ['autodocs']
} satisfies Meta<typeof LevelUpModal>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    level: 3,
    onClose: () => undefined
  } as unknown as ComponentProps<typeof LevelUpModal>
}
