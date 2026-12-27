import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { Modal } from '@/DesignSystem/Modal/Modal.component'

const meta = {
  title: 'Design System/Modal/Modal',
  component: Modal,
  tags: ['autodocs']
} satisfies Meta<typeof Modal>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: 'Sample label',
    children: 'Sample content'
  } as unknown as ComponentProps<typeof Modal>
}
