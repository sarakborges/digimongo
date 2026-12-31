import type { Meta, StoryObj } from '@storybook/react-vite'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.constants'

import { CaptureRewardsList } from '@/Components/organisms/CaptureRewardsList/CaptureRewardsList.component'

const species = Object.values(DIGIMON_SPECIES)[0]

const meta = {
  title: 'Components/organisms/CaptureRewardsList',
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
