import type { Meta, StoryObj } from '@storybook/react-vite'

import { CaptureScreen } from './CaptureScreen.component'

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
  description: 'A small reptilian Digimon with a brave personality.',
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

const encounter = {
  id: 'encounter-agumon',
  speciesId: 'agumon',
  name: 'Agumon',
  level: 3,
  ivs: { attack: 12, defense: 10, stamina: 11 },
  latitude: -30.0346,
  longitude: -51.2177,
  fastAttack: {
    id: 'charge',
    name: 'Pepper Breath',
    type: 'fast',
    element: 'Fire',
    damage: 20,
    cooldown: 2
  },
  chargedAttack: {
    id: 'san-no-awa-charged',
    name: 'Bubble Blow',
    type: 'charged',
    element: 'Water',
    damage: 35,
    cooldown: 4
  }
}

const meta = {
  title: 'Components/Main/Game/CaptureScreen',
  component: CaptureScreen,
  tags: ['autodocs']
} satisfies Meta<typeof CaptureScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    encounter,
    species,
    onSuccess: () => undefined,
    onFlee: async () => true,
    onExit: () => undefined
  }
}
