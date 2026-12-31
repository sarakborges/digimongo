import type { ComponentProps } from 'react'

import { PlayerNameModal } from './PlayerNameModal.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Onboarding/PlayerNameModal/PlayerNameModal',
  component: PlayerNameModal,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerNameModal>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    error: null,
    onSubmit: () => undefined
  } as unknown as ComponentProps<typeof PlayerNameModal>
}
