import type { Meta, StoryObj } from '@storybook/react-vite'

import { WorldPointDetails } from '@/Components/organisms/WorldPointDetails/Index'

const meta = {
  title: 'Components/organisms/WorldPointDetails',
  component: WorldPointDetails,
  tags: ['autodocs']
} satisfies Meta<typeof WorldPointDetails>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    variant: 'access-point',
    point: {
      id: 'sample-id',
      name: 'Agumon',
      category: 'Access point',
      categoryValue: 'Community landmark',
      available: true,
      osmUrl: 'https://www.openstreetmap.org/',
      latitude: -30.0346,
      longitude: -51.2177,
      tags: {}
    }
  }
}
