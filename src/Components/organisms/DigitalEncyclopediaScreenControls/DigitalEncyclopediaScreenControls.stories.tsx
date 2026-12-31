import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigitalEncyclopediaScreenControls } from '@/Components/organisms/DigitalEncyclopediaScreenControls'

const meta = {
  title: 'Components/organisms/DigitalEncyclopediaScreenControls',
  component: DigitalEncyclopediaScreenControls,
  tags: ['autodocs']
} satisfies Meta<typeof DigitalEncyclopediaScreenControls>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    format: 'table',
    sortMethod: 'name',
    sortDirection: 'ascending',
    onFormatChange: () => undefined,
    onSortChange: () => undefined
  }
}
