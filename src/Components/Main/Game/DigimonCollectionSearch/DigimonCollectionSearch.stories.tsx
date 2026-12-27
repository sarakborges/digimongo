import type { ComponentProps } from 'react'

import { DigimonCollectionSearch } from '@/Components/Main/Game/DigimonCollectionSearch/DigimonCollectionSearch.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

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
