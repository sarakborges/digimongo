import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { Authentication } from '@/Components/pages/Authentication/Authentication.component'

const meta = {
  title: 'Components/pages/Authentication/Authentication',
  component: Authentication,
  tags: ['autodocs']
} satisfies Meta<typeof Authentication>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onAuthenticated: () => undefined
  } as unknown as ComponentProps<typeof Authentication>
}
