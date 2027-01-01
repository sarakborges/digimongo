import type { Meta, StoryObj } from '@storybook/react-vite'

import { useWorldInteractionStore } from '@/stores/worldInteraction.store'

import { DungeonScreen } from '@/Components/pages/DungeonScreen/Index'

const meta = {
  title: 'Components/pages/DungeonScreen',
  component: DungeonScreen,
  tags: ['autodocs'],
  beforeEach: () => {
    useWorldInteractionStore.setState({
      selectedDungeon: {
        id: 'sample-id',
        name: 'Agumon',
        category: 'Dungeon',
        categoryValue: 'Training ground',
        available: true,
        osmUrl: 'https://www.openstreetmap.org/',
        latitude: -30.0346,
        longitude: -51.2177,
        tags: {}
      }
    })
    return () => useWorldInteractionStore.getState().reset()
  }
} satisfies Meta<typeof DungeonScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
