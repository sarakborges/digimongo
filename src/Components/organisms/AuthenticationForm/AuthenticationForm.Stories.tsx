import type { Meta, StoryObj } from '@storybook/react-vite'

import { AuthenticationForm } from '@/Components/organisms/AuthenticationForm/Index'

const meta = {
  title: 'Components/organisms/AuthenticationForm',
  component: AuthenticationForm,
  tags: ['autodocs']
} satisfies Meta<typeof AuthenticationForm>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    mode: 'login',
    message: '',
    isLoading: false,
    onSubmit: () => undefined,
    onToggleMode: () => undefined
  }
}
