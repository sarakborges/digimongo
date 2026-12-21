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
    digimon: {
      id: 'sample-id',
      speciesId: 'agumon',
      name: 'Agumon',
      capturedAt: '2026-01-01T12:00:00.000Z'
    },
    digitalEnergy: 1,
    speciesCodes: {},
    pageStyle: {},
    interactionClass: 'Sample value',
    onTrain: async () => true,
    onRequestRename: () => undefined,
    onTransitionEnd: () => undefined
  } as unknown as ComponentProps<typeof DigimonDetailsCarousel>
}
