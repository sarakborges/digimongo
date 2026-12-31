import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonCollectionSearch } from '@/Components/molecules/DigimonCollectionSearch'

const meta = {
  title: 'Components/molecules/DigimonCollectionSearch',
  component: DigimonCollectionSearch,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonCollectionSearch>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    value: 'Agumon',
    onChange: () => undefined
  }
}
