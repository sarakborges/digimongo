import { InventoryScreenTabPage } from './InventoryScreenTabPage.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/InventoryScreenTabPage/InventoryScreenTabPage',
  component: InventoryScreenTabPage,
  tags: ['autodocs']
} satisfies Meta<typeof InventoryScreenTabPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    tab: 'items',
    itemCategories: [],
    resourceCategories: [],
    displayFormat: 'table'
  }
}
