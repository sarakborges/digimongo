import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonDecomposeModal } from '@/Components/organisms/DigimonDecomposeModal/Index'

const meta = {
  title: 'Components/organisms/DigimonDecomposeModal',
  component: DigimonDecomposeModal,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonDecomposeModal>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    displayName: 'Agumon',
    onCancel: () => undefined,
    onConfirm: () => undefined,
    status: 'idle'
  }
}

export const Saving: Story = {
  args: {
    displayName: 'Agumon',
    onCancel: () => undefined,
    onConfirm: () => undefined,
    status: 'saving'
  }
}

export const Error: Story = {
  args: {
    displayName: 'Agumon',
    onCancel: () => undefined,
    onConfirm: () => undefined,
    status: 'error'
  }
}
