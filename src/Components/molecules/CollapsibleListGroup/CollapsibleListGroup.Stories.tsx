import { CollapsibleListGroup } from '@/Components/molecules/CollapsibleListGroup/Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/molecules/CollapsibleListGroup',
  component: CollapsibleListGroup,
  tags: ['autodocs']
} satisfies Meta<typeof CollapsibleListGroup>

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
