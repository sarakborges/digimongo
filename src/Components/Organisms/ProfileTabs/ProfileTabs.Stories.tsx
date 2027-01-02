import { ProfileTabs } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/organisms/ProfileTabs',
  component: ProfileTabs,
  tags: ['autodocs']
} satisfies Meta<typeof ProfileTabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
