import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonDecomposeModal } from '@/Components/Main/Game/DigimonDecomposeModal/DigimonDecomposeModal.component'

const meta = {
  title: 'Components/Main/Game/DigimonDecomposeModal/DigimonDecomposeModal',
  component: DigimonDecomposeModal,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonDecomposeModal>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    open: true,
    displayName: 'Sample value',
    onCancel: () => undefined,
    onConfirm: () => undefined
  } as unknown as ComponentProps<typeof DigimonDecomposeModal>
}
