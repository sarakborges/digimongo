import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonCollectionScreen } from '@/Components/Main/Game/DigimonCollectionScreen/DigimonCollectionScreen.component'

const meta = {
  title: 'Components/Main/Game/DigimonCollectionScreen/DigimonCollectionScreen',
  component: DigimonCollectionScreen,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonCollectionScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    collection: [
      {
        id: 'sample-id',
        speciesId: 'agumon',
        name: 'Agumon',
        capturedAt: '2026-01-01T12:00:00.000Z'
      }
    ],
    digitamas: [{ id: 'sample-id', foundAt: 1 }],
    speciesById: {},
    onBack: () => undefined,
    onSelect: () => undefined,
    onVisibleDigimonIdsChange: () => undefined,
    onSortPreferencesChange: () => undefined
  } as unknown as ComponentProps<typeof DigimonCollectionScreen>
}
