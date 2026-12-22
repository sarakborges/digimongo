import type { ComponentProps } from 'react'

import { DigitamaCollectionList } from './DigitamaCollectionList.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/DigitamaCollectionList/DigitamaCollectionList',
  component: DigitamaCollectionList,
  tags: ['autodocs']
} satisfies Meta<typeof DigitamaCollectionList>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    digitamas: [
      { id: 'sample-id', digitamaId: 'digitama-da', foundAt: 1 }
    ]
  } as unknown as ComponentProps<typeof DigitamaCollectionList>
}
