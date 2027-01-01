import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonTrainingConfirmationModal } from '@/Components/organisms/DigimonTrainingConfirmationModal/Index'

const meta = {
  title: 'Components/organisms/DigimonTrainingConfirmationModal',
  component: DigimonTrainingConfirmationModal,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonTrainingConfirmationModal>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    digimon: {
      id: 'sample-id',
      speciesId: 'agumon',
      name: 'Agumon',
      capturedAt: 1767268800000
    },
    open: true,
    onCancel: () => undefined,
    onConfirm: () => undefined
  }
}
