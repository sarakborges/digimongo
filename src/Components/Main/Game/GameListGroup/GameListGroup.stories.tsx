import { GameListGroup } from './GameListGroup.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GameListGroup',
  component: GameListGroup,
  tags: ['autodocs']
} satisfies Meta<typeof GameListGroup>

export default meta
type Story = StoryObj<typeof meta>

export const CollapsibleGroup: Story = {
  args: {
    label: 'Rookies',
    children: (
      <ul>
        <li>Agumon</li>
        <li>Gabumon</li>
        <li>Patamon</li>
      </ul>
    )
  }
}

export const WithoutHeading: Story = {
  args: {
    children: (
      <ul>
        <li>First item</li>
        <li>Second item</li>
      </ul>
    )
  }
}
