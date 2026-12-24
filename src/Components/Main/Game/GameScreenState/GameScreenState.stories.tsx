import { GameScreenState } from './GameScreenState.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GameScreenState/GameScreenState',
  component: GameScreenState,
  tags: ['autodocs']
} satisfies Meta<typeof GameScreenState>

export default meta
type Story = StoryObj<typeof meta>

export const Empty: Story = {
  args: {
    variant: 'empty',
    title: 'No Digimon yet',
    description: 'Captured Digimon will appear here.'
  }
}

export const NoResults: Story = {
  args: {
    variant: 'no-results',
    title: 'No results',
    description: 'Try another search.'
  }
}

export const Loading: Story = {
  args: {
    variant: 'loading',
    message: 'Loading inventory...'
  }
}

export const Error: Story = {
  args: {
    variant: 'error',
    title: 'Inventory unavailable',
    description: 'Please try again later.'
  }
}
