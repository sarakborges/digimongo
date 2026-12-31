import { GroupedList } from './GroupedList.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GroupedList',
  component: GroupedList,
  tags: ['autodocs']
} satisfies Meta<typeof GroupedList>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <GroupedList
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
