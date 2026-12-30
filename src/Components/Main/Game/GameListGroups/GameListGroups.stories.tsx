import { GameListGroups } from './GameListGroups.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GameListGroups',
  component: GameListGroups,
  tags: ['autodocs']
} satisfies Meta<typeof GameListGroups>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <GameListGroups
      groups={[
        { label: 'First group', items: ['Alpha', 'Beta'] },
        { label: 'Second group', items: ['Gamma', 'Delta'] }
      ]}
      renderItems={(items) => (
        <ul>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    />
  )
}
