import type { DigimonEncounter } from '@/Types'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.constants'

import { CaptureScreen } from '@/Components/Main/Game/CaptureScreen/CaptureScreen.component'

const species = Object.values(DIGIMON_SPECIES)[0]
const encounter: DigimonEncounter = {
  id: 'encounter-agumon',
  speciesId: species.id,
  name: species.name,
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
