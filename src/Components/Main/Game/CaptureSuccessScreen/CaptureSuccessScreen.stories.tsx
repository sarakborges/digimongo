import { CaptureSuccessScreen } from './CaptureSuccessScreen.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { AGUMON_SPECIES } from '../../../../GameData/Digimon/Agumon.digimon'

const meta = {
  title: 'Components/Main/Game/CaptureSuccessScreen/CaptureSuccessScreen',
  component: CaptureSuccessScreen,
  tags: ['autodocs']
} satisfies Meta<typeof CaptureSuccessScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    species: AGUMON_SPECIES,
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
    saveError: null,
    onRetry: () => undefined,
    onViewDigimon: () => undefined,
    onReturnToMap: () => undefined
  }
}
