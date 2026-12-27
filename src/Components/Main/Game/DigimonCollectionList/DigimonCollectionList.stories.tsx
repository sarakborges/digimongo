import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonCollectionList } from '@/Components/Main/Game/DigimonCollectionList/DigimonCollectionList.component'

const meta = {
  title: 'Components/Main/Game/DigimonCollectionList/DigimonCollectionList',
  component: DigimonCollectionList,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonCollectionList>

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
    speciesById: {},
    onSelect: () => undefined
  } as unknown as ComponentProps<typeof DigimonCollectionList>
}
