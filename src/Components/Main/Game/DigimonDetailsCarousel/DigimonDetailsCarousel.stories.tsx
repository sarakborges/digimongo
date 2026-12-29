import type { ComponentProps } from 'react'

import { DigimonDetailsCarousel } from './DigimonDetailsCarousel.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/DigimonDetailsCarousel/DigimonDetailsCarousel',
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
  } as unknown as ComponentProps<typeof DigimonDetailsCarousel>
}
