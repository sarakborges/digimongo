import { MapSurface } from '@/Components/Atoms/MapSurface/Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/atoms/MapSurface',
  component: MapSurface,
  tags: ['autodocs']
} satisfies Meta<typeof MapSurface>

export default meta
type Story = StoryObj<typeof meta>

export const Visible: Story = {
  args: {
    containerRef: () => undefined,
    isVisible: true,
    label: 'Player map'
  }
}

export const Hidden: Story = {
  args: {
    containerRef: () => undefined,
    isVisible: false,
    label: 'Player map'
  }
}
