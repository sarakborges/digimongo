import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonCollectionSearch } from '@/Components/Main/Game/DigimonCollectionSearch/DigimonCollectionSearch.component'

const meta = {
  title: 'Components/Main/Game/DigimonCollectionSearch/DigimonCollectionSearch',
  component: DigimonCollectionSearch,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonCollectionSearch>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    value: 'Sample value',
    onChange: () => undefined
  } as unknown as ComponentProps<typeof DigimonCollectionSearch>
}
