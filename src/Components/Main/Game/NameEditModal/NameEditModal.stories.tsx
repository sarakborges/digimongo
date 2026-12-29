import { Input } from '@/DesignSystem/Input'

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
    title: 'Edit name',
    onSave: () => undefined,
    children: <Input id="name-edit-sample" label="Name" defaultValue="Agumon" />
  }
}
