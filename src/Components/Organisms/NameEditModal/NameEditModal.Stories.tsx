import { NameEditModal } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from '@/DesignSystem/Button/Index'
import { Input } from '@/DesignSystem/Input/Index'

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
    children: (
      <>
        <Input id="name-edit-sample" label="Name" defaultValue="Agumon" />
        <Button type="submit">Save</Button>
      </>
    )
  }
}
