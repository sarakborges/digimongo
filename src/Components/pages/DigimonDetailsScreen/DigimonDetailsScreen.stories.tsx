import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonDetailsScreen } from '@/Components/pages/DigimonDetailsScreen/DigimonDetailsScreen.component'

const meta = {
  title: 'Components/pages/DigimonDetailsScreen',
  component: DigimonDetailsScreen,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonDetailsScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    pages: [
      {
        id: 'sample-id',
        speciesId: 'agumon',
        name: 'Agumon',
        capturedAt: 1767268800000
      }
    ],
    activeIndex: 0,
    onNavigate: () => undefined,
    onAction: async () => true
  }
}
