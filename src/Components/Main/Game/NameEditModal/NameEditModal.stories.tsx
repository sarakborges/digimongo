import { NameEditModal } from './NameEditModal.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/NameEditModal/NameEditModal',
  component: NameEditModal,
  tags: ['autodocs']
} satisfies Meta<typeof NameEditModal>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    open: true,
    title: 'Edit Digimon name',
    inputId: 'digimon-name',
    inputLabel: 'Name',
    value: 'Agumon',
    saveLabel: 'Save',
    cancelLabel: 'Cancel',
    onChange: () => undefined,
    onCancel: () => undefined,
    onSave: () => undefined
  }
}
