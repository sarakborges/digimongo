import { Input } from '@/DesignSystem/Input'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { NameEditModal } from '@/Components/organisms/NameEditModal/Index'

const meta = {
  title: 'Components/organisms/NameEditModal',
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
