import { ListViewControls } from './ListViewControls.Component'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { ListSortScreen } from '@/Components/Organisms/ListSortScreen/Index'

const meta = {
  title: 'Components/molecules/ListViewControls',
  component: ListViewControls,
  tags: ['autodocs']
} satisfies Meta<typeof ListViewControls>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    format: 'table',
    onFormatChange: () => undefined,
    children: (
      <ListSortScreen
        sortValue="name"
        sortDirection="ascending"
        sortMenuLabel="Sort items"
        sortOptions={[{ value: 'name', label: 'Name', icon: 'A–Z' }]}
        onSortChange={() => undefined}
      />
    )
  }
}
