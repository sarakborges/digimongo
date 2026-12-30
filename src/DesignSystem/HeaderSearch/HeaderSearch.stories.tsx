import type { ComponentProps } from 'react'

import { HeaderSearch } from './HeaderSearch.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'DesignSystem/HeaderSearch/HeaderSearch',
  component: HeaderSearch,
  tags: ['autodocs']
} satisfies Meta<typeof HeaderSearch>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: 'Search',
    placeholder: 'Search Digimon',
    value: '',
    clearLabel: 'Clear search',
    onChange: () => undefined
  } as unknown as ComponentProps<typeof HeaderSearch>
}
