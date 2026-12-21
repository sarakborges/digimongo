import type { ComponentProps } from 'react'

import { MapAttribution } from './MapAttribution.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/MapAttribution/MapAttribution',
  component: MapAttribution,
  tags: ['autodocs']
} satisfies Meta<typeof MapAttribution>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    visible: true,
    children: 'Sample content'
  } as unknown as ComponentProps<typeof MapAttribution>
}
