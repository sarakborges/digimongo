import type { DigimonSpecies } from '../../../../Types'
import { CaptureRewardsList } from './CaptureRewardsList.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const species: DigimonSpecies = {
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
  description: 'A small reptilian Digimon with a brave personality.',
  referenceUrl:
    'https://digimon.net/reference/detail.php?directory_name=agumon',
  capture: {
    clicksRequired: 3,
    missEscapeChanceIncrease: 0.1,
    movementPattern: 'stationary',
    movementSpeed: 0,
    hitboxWidth: 80,
    hitboxHeight: 80
  }
}

const meta = {
  title: 'Components/Main/Game/CaptureRewardsList',
  component: CaptureRewardsList,
  tags: ['autodocs']
} satisfies Meta<typeof CaptureRewardsList>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    species,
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
    }
  }
}
