import type { Meta, StoryObj } from '@storybook/react-vite'

import { GameCaptureLayer } from './GameCaptureLayer.component'

const species = {
  id: 'agumon',
  name: 'Agumon',
  japaneseName: 'アグモン',
  stage: 'Rookie',
  attribute: 'Vaccine',
  fields: ["Dragon's Roar"],
  attackIds: ['charge'],
  baseStats: { attack: 10, defense: 8, stamina: 12 },
  codeFragmentDrop: { min: 1, max: 2 },
  patternDropChance: 0.1,
  description: 'A small reptilian Digimon.',
  referenceUrl: 'https://digimon.net/reference/detail.php?directory_name=agumon',
  capture: {
    clicksRequired: 3,
    missEscapeChanceIncrease: 0.1,
    movementPattern: 'stationary',
    movementSpeed: 0,
    hitboxWidth: 80,
    hitboxHeight: 80
  }
}

const rewards = {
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
}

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
    rewards,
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
