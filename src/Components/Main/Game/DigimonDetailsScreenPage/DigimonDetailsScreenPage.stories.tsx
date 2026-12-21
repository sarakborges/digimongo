import type { ComponentProps } from 'react'

import { DigimonDetailsScreenPage } from './DigimonDetailsScreenPage.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/DigimonDetailsScreenPage/DigimonDetailsScreenPage',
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
      capturedAt: '2026-01-01T12:00:00.000Z'
    },
    idSuffix: 'Sample value',
    digitalEnergy: 1,
    speciesCodes: {},
    onTrain: async () => true
  } as unknown as ComponentProps<typeof DigimonDetailsScreenPage>
}
