import type { ComponentProps } from 'react'

import { ProfileIdentity } from './ProfileIdentity.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/molecules/ProfileIdentity/ProfileIdentity',
  component: ProfileIdentity,
  tags: ['autodocs']
} satisfies Meta<typeof ProfileIdentity>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    name: 'Agumon'
  } as unknown as ComponentProps<typeof ProfileIdentity>
}
