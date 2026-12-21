import type { ComponentProps } from 'react'

import { DigimonDetailsScreen } from './DigimonDetailsScreen.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/DigimonDetailsScreen/DigimonDetailsScreen',
  component: DigimonDetailsScreen,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonDetailsScreen>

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
    onBack: () => undefined,
    onDecompose: async () => true,
    onNavigate: () => undefined,
    onTrain: async () => true,
    onRename: async () => true,
    canNavigatePrevious: true,
    canNavigateNext: true
  } as unknown as ComponentProps<typeof DigimonDetailsScreen>
}
