import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonCollectionGrid } from '@/Components/Main/Game/DigimonCollectionGrid/DigimonCollectionGrid.component'

const meta = {
  title: 'Components/Main/Game/DigimonCollectionGrid/DigimonCollectionGrid',
  component: DigimonCollectionGrid,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonCollectionGrid>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    digimons: [
      {
        id: 'sample-id',
        speciesId: 'agumon',
        name: 'Agumon',
        capturedAt: '2026-01-01T12:00:00.000Z'
      }
    ],
    collectionCount: 1,
    speciesById: {},
    onSelect: () => undefined,
    displayFormat: 'table'
  } as unknown as ComponentProps<typeof DigimonCollectionGrid>
}
