import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigitamaCollectionList } from '@/Components/organisms/DigitamaCollectionList/Index'

const meta = {
  title: 'Components/organisms/DigitamaCollectionList',
  component: DigitamaCollectionList,
  tags: ['autodocs']
} satisfies Meta<typeof DigitamaCollectionList>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    digitamas: [{ id: 'sample-id', digitamaId: 'digitama-da', foundAt: 1 }]
  }
}
