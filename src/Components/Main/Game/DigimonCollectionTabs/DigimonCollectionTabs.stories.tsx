import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonCollectionTabs } from '@/Components/Main/Game/DigimonCollectionTabs/DigimonCollectionTabs.component'

const meta = {
  title: 'Components/Main/Game/DigimonCollectionTabs/DigimonCollectionTabs',
  component: DigimonCollectionTabs,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonCollectionTabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    activeTab: 'digimons',
    collectionCount: 1,
    digitamaCount: 1,
    onChange: () => undefined
  } as unknown as ComponentProps<typeof DigimonCollectionTabs>
}
