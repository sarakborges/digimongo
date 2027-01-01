import type { Meta, StoryObj } from '@storybook/react-vite'

import { MapAttribution } from '@/Components/atoms/MapAttribution/Index'

const meta = {
  title: 'Components/atoms/MapAttribution',
  component: MapAttribution,
  tags: ['autodocs']
} satisfies Meta<typeof MapAttribution>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    visible: true,
    children: 'Map data attribution'
  }
}
