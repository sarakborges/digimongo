import { PointOfInterestScreen } from './Index'
import { useWorldInteractionStore } from '@/Stores/WorldInteraction.Store'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/pages/PointOfInterestScreen',
  component: PointOfInterestScreen,
  tags: ['autodocs'],
  beforeEach: () => {
    useWorldInteractionStore.setState({
      selectedPointOfInterest: {
        id: 'sample-id',
        name: 'Agumon',
        category: 'Access point',
        categoryValue: 'Community landmark',
        available: false,
        osmUrl: 'https://www.openstreetmap.org/',
        latitude: -30.0346,
        longitude: -51.2177,
        tags: {}
      }
    })
    return () => useWorldInteractionStore.getState().reset()
  }
} satisfies Meta<typeof PointOfInterestScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {}
}
