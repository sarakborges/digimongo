import type { Meta, StoryObj } from '@storybook/react-vite'

import {
  DigimonEvolutionRequirement
} from './DigimonEvolutionRequirement.component'

const meta = {
  title:
    'Components/Main/Game/DigimonEvolutionRequirement/DigimonEvolutionRequirement',
  component: DigimonEvolutionRequirement,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonEvolutionRequirement>

export default meta
type Story = StoryObj<typeof meta>

export const FieldCode: Story = {
  args: {
    label: 'Nature Spirits Code',
    quantity: 2,
    available: 5,
    percentage: 15,
    amountPerUnit: 1,
    onDecrease: () => undefined,
    onIncrease: () => undefined
  }
}

export const MandatoryDigitalEnergy: Story = {
  args: {
    label: 'Digital Energy',
    quantity: 1,
    available: 1,
    percentage: 0,
    amountPerUnit: 5000,
    mandatory: true,
    onDecrease: () => undefined,
    onIncrease: () => undefined
  }
}
