import { DigimonDetailsScreen } from './Index'
import { useDigimonCollectionStore } from '@/Stores/DigimonCollection.Store'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { getPlayerCloudStateQueryOptions } from '@/Helpers/Systems/PlayerCloud/Index'
import type { PlayerCloudState } from '@/Helpers/Systems/PlayerCloud/PlayerCloudState.Type'
import { queryClient } from '@/Helpers/Systems/Query/QueryClient.Helper'

const playerCloudState: PlayerCloudState = {
  profile: null,
  collection: [
    {
      id: 'agumon-1',
      speciesId: 'agumon',
      name: 'Agumon',
      capturedAt: 1767268800000
    },
    {
      id: 'agumon-2',
      speciesId: 'agumon',
      name: 'Agumon',
      capturedAt: 1767268801000
    },
    {
      id: 'agumon-3',
      speciesId: 'agumon',
      name: 'Agumon',
      capturedAt: 1767268802000
    }
  ],
  digitamas: [],
  inventory: [],
  inventoryStatus: 'ready',
  spawnState: {
    encounters: {},
    dismissed: {}
  },
  friends: null
}
const queryKey = getPlayerCloudStateQueryOptions().queryKey

const meta = {
  title: 'Components/pages/DigimonDetailsScreen',
  component: DigimonDetailsScreen,
  tags: ['autodocs'],
  beforeEach: () => {
    queryClient.setQueryData(queryKey, playerCloudState)
    useDigimonCollectionStore.setState({
      selectedDigimonId: 'agumon-2',
      visibleDigimonIds: ['agumon-1', 'agumon-2', 'agumon-3']
    })
    return () => {
      queryClient.removeQueries({ queryKey, exact: true })
      useDigimonCollectionStore.getState().reset()
    }
  }
} satisfies Meta<typeof DigimonDetailsScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
