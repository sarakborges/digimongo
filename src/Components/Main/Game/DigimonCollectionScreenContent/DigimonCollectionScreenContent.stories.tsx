import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonCollectionScreenContent } from '@/Components/Main/Game/DigimonCollectionScreenContent/DigimonCollectionScreenContent.component'

const meta = {
  title:
    'Components/Main/Game/DigimonCollectionScreenContent/DigimonCollectionScreenContent',
  component: DigimonCollectionScreenContent,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonCollectionScreenContent>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    activeTab: 'digimons',
    displayFormat: 'table',
    collectionCount: 1,
    digitamaCount: 1,
    searchTerm: '',
    visibleDigimons: [
      {
        id: 'sample-id',
        speciesId: 'agumon',
        name: 'Agumon',
        capturedAt: '2026-01-01T12:00:00.000Z'
      }
    ],
    digitamas: [{ id: 'sample-id', foundAt: 1 }],
    speciesById: {},
    pageStyle: {},
    interactionClass: 'Sample value',
    onTransitionEnd: () => undefined,
    onTabChange: () => undefined,
    onSearchChange: () => undefined,
    onSelect: () => undefined
  } as unknown as ComponentProps<typeof DigimonCollectionScreenContent>
}
