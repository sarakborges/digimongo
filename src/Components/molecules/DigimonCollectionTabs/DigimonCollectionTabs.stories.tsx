import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonCollectionTabs } from '@/Components/molecules/DigimonCollectionTabs'

const meta = {
  title: 'Components/molecules/DigimonCollectionTabs',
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
  }
}
