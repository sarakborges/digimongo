import { DigimonCollectionDigimonPage } from './DigimonCollectionDigimonPage.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/DigimonCollectionDigimonPage',
  component: DigimonCollectionDigimonPage,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonCollectionDigimonPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    collectionCount: 1,
    displayFormat: 'table',
    visibleDigimons: [
      {
        id: 'sample-id',
        speciesId: 'agumon',
        name: 'Agumon',
        capturedAt: 1767268800000
      }
    ],
    sortMethod: 'recent',
    onSelect: () => undefined
  }
}

export const Empty: Story = {
  args: {
    collectionCount: 0,
    displayFormat: 'table',
    visibleDigimons: [],
    sortMethod: 'recent',
    onSelect: () => undefined
  }
}
