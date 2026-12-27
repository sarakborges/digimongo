import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { Authentication } from '@/Components/Main/Authentication/Authentication.component'

const meta = {
  title: 'Components/Main/Authentication/Authentication',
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
