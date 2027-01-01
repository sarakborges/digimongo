import { DigimonDetailsScreenPage } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/organisms/DigimonDetailsScreenPage',
  component: DigimonDetailsScreenPage,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonDetailsScreenPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    digimon: {
      id: 'sample-id',
      speciesId: 'agumon',
      name: 'Agumon',
      capturedAt: 1767268800000
    },
    onTrain: async () => true
  }
}
