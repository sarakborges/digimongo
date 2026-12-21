import type { ComponentProps } from 'react'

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
    title: 'Sample title',
    inputId: 'Sample value',
    inputLabel: 'Sample value',
    value: 'Sample value',
    saveLabel: 'Sample value',
    cancelLabel: 'Sample value',
    onChange: () => undefined,
    onCancel: () => undefined,
    onSave: () => undefined
  } as unknown as ComponentProps<typeof NameEditModal>
}
