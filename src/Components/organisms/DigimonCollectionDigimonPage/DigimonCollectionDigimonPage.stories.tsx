import type { Meta, StoryObj } from '@storybook/react-vite'

import { useDigimonCollectionStore } from '@/stores/digimonCollection.store'
import { useGameNavigationStore } from '@/stores/gameNavigation.store'

import { DigimonCollectionDigimonPage } from '@/Components/organisms/DigimonCollectionDigimonPage'

const meta = {
  title: 'Components/organisms/DigimonCollectionDigimonPage',
  component: DigimonCollectionDigimonPage,
  tags: ['autodocs'],
  beforeEach: () => {
    useDigimonCollectionStore.getState().reset()
    useGameNavigationStore.getState().reset()
    return () => {
      useDigimonCollectionStore.getState().reset()
      useGameNavigationStore.getState().reset()
    }
  }
} satisfies Meta<typeof DigimonCollectionDigimonPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    collectionCount: 1,
    displayFormat: 'table',
    visibleDigimons: [
      {
        id: 'sample-id',
        speciesId: 'agumon',
        name: 'Agumon',
        capturedAt: 1767268800000
      }
    ],
    sortMethod: 'recent',
  }
}

export const Empty: Story = {
  args: {
    collectionCount: 0,
    displayFormat: 'table',
    visibleDigimons: [],
    sortMethod: 'recent',
  }
}
