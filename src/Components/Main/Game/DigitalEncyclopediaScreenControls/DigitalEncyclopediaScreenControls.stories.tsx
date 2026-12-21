import type { ComponentProps } from 'react'

import { DigitalEncyclopediaScreenControls } from './DigitalEncyclopediaScreenControls.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/DigitalEncyclopediaScreenControls/DigitalEncyclopediaScreenControls',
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
  } as unknown as ComponentProps<typeof DigitalEncyclopediaScreenControls>
}
