import type { Meta, StoryObj } from '@storybook/react-vite'

import { DIGIMON_SPECIES } from '../../../../Constants/Digimon.constants'
import { GameCaptureLayer } from './GameCaptureLayer.component'

const species = Object.values(DIGIMON_SPECIES)[0]

const meta = {
  title: 'Components/Main/Game/GameCaptureLayer',
  component: GameCaptureLayer,
  tags: ['autodocs']
} satisfies Meta<typeof GameCaptureLayer>

export default meta
type Story = StoryObj<typeof meta>

export const CaptureRewards: Story = {
  args: {
    encounter: null,
    capturedSpecies: species,
    rewards: {
      digitalEnergy: 10,
      speciesCode: 1,
      fieldCodes: [{ field: "Dragon's Roar", quantity: 2 }],
      attributeCodes: [{ attribute: 'Vaccine', quantity: 1 }],
      codeFragments: 1,
      patternDiscovered: true,
      experience: 20,
      firstSpeciesBonus: 5,
      dailyBonus: 3,
      noErrorsBonus: 2
    },
    isSavingCapture: false,
    captureSaveError: null,
    onCaptureSuccess: () => undefined,
    onRetryCaptureSave: () => undefined,
    onCaptureFlee: async () => true,
    onCaptureExit: () => undefined,
    onViewDigimon: () => undefined,
    onReturnToMap: () => undefined
  }
}
