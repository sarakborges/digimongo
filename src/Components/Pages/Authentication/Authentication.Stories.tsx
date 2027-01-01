import type { ComponentProps } from 'react'

import { Authentication } from './Authentication.Component'
import type { Meta, StoryObj } from '@storybook/react-vite'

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
