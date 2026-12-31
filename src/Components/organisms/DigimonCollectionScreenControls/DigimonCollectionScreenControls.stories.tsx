import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonCollectionScreenControls } from '@/Components/organisms/DigimonCollectionScreenControls'

const meta = {
  title: 'Components/organisms/DigimonCollectionScreenControls',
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
  }
}
