import { ProfileIdentity } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/molecules/ProfileIdentity',
  component: ProfileIdentity,
  tags: ['autodocs']
} satisfies Meta<typeof ProfileIdentity>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    name: 'Agumon'
  }
}
