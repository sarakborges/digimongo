import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonCollectionScreenControls } from '@/Components/Main/Game/DigimonCollectionScreenControls/DigimonCollectionScreenControls.component'

const meta = {
  title:
    'Components/Main/Game/DigimonCollectionScreenControls/DigimonCollectionScreenControls',
  component: DigimonCollectionScreenControls,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonCollectionScreenControls>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    format: 'table',
    sortMethod: 'recent',
    sortDirection: 'ascending',
    onFormatChange: () => undefined,
    onSortChange: () => undefined
  } as unknown as ComponentProps<typeof DigimonCollectionScreenControls>
}
