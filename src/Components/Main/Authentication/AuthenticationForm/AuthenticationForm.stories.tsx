import type { ComponentProps } from 'react'

import { AuthenticationForm } from '@/Components/Main/Authentication/AuthenticationForm/AuthenticationForm.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Authentication/AuthenticationForm/AuthenticationForm',
  component: AuthenticationForm,
  tags: ['autodocs']
} satisfies Meta<typeof AuthenticationForm>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    mode: 'login',
    message: 'Sample message',
    isLoading: false,
    onSubmit: () => undefined,
    onToggleMode: () => undefined
  } as unknown as ComponentProps<typeof AuthenticationForm>
}
