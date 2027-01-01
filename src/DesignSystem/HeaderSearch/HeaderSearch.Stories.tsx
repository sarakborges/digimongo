import { HeaderSearch } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Design System/HeaderSearch',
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
  }
}
