import type { ComponentProps } from 'react'

import { Modal } from '@/DesignSystem/Modal/Modal.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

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
