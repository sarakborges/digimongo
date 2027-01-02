import { CapturedDigimonList } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const capturedDigimon = {
  id: 'sample-id',
  speciesId: 'agumon',
  name: 'Agumon',
  capturedAt: 1767268800000
}

const meta = {
  title: 'Components/organisms/CapturedDigimonList',
  component: CapturedDigimonList,
  tags: ['autodocs']
} satisfies Meta<typeof CapturedDigimonList>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    groups: [{ label: 'A', items: [capturedDigimon] }],
    displayFormat: 'table',
    searchTerm: '',
    collectionCount: 1,
    onSearchChange: () => undefined
  }
}

export const Empty: Story = {
  args: {
    groups: [],
    displayFormat: 'table',
    searchTerm: '',
    collectionCount: 0,
    onSearchChange: () => undefined
  }
}
