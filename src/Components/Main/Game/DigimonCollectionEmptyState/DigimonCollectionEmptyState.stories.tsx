import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonCollectionEmptyState } from '@/Components/Main/Game/DigimonCollectionEmptyState/DigimonCollectionEmptyState.component'

const meta = {
  title:
    'Components/Main/Game/DigimonCollectionEmptyState/DigimonCollectionEmptyState',
  component: DigimonCollectionEmptyState,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonCollectionEmptyState>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: 'Sample title',
    description: 'A small reptilian Digimon with a brave personality.'
  } as unknown as ComponentProps<typeof DigimonCollectionEmptyState>
}
