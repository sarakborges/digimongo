import { GameSearchInput } from './GameSearchInput.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GameSearchInput/GameSearchInput',
  component: GameSearchInput,
  tags: ['autodocs']
} satisfies Meta<typeof GameSearchInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    id: 'game-search-input',
    label: 'Search',
    placeholder: 'Search entries',
    value: 'Agumon',
    clearButtonLabel: 'Clear search',
    onChange: () => undefined
  }
}

export const WithoutClearButton: Story = {
  args: {
    id: 'game-search-input-without-clear',
    label: 'Search',
    placeholder: 'Search entries',
    value: '',
    onChange: () => undefined
  }
}
