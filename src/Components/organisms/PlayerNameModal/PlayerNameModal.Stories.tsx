import type { Meta, StoryObj } from '@storybook/react-vite'

import { PlayerNameModal } from '@/Components/organisms/PlayerNameModal/Index'

const meta = {
  title: 'Components/organisms/PlayerNameModal',
  component: PlayerNameModal,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerNameModal>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    error: '',
    onSubmit: () => undefined
  }
}
