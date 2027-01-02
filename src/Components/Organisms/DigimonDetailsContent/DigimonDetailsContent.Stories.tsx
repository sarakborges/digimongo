import { DigimonDetailsContent } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/organisms/DigimonDetailsContent',
  component: DigimonDetailsContent,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonDetailsContent>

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
