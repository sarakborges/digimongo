import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonDetailsCarousel } from '@/Components/organisms/DigimonDetailsCarousel/Index'

const meta = {
  title: 'Components/organisms/DigimonDetailsCarousel',
  component: DigimonDetailsCarousel,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonDetailsCarousel>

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
    pageStyle: {},
    onTransitionEnd: () => undefined,
    onAction: async () => true
  }
}
