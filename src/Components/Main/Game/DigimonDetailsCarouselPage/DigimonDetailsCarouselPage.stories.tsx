import type { ComponentProps } from 'react'

import { DigimonDetailsCarouselPage } from './DigimonDetailsCarouselPage.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/DigimonDetailsCarouselPage/DigimonDetailsCarouselPage',
  component: DigimonDetailsCarouselPage,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonDetailsCarouselPage>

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
    position: 'previous',
    idSuffix: 'Sample value',
    digitalEnergy: 1,
    speciesCodes: {},
    pageStyle: {},
    interactionClass: 'Sample value',
    onTrain: async () => true
  } as unknown as ComponentProps<typeof DigimonDetailsCarouselPage>
}
