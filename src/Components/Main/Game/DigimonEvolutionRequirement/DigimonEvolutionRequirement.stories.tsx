import { DigimonEvolutionRequirement } from './DigimonEvolutionRequirement.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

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
    requirement: {
      type: 'fieldCode',
      resourceId: 'Nature Spirits',
      percentage: 15,
      amountPerUnit: 1
    },
    quantity: 2,
    available: 5,
    onDecrease: () => undefined,
    onIncrease: () => undefined
  }
}

export const MandatoryDigitalEnergy: Story = {
  args: {
    requirement: {
      type: 'digitalEnergy',
      resourceId: 'digitalEnergy',
      percentage: 0,
      amountPerUnit: 5000,
      mandatory: true
    },
    quantity: 1,
    available: 1
  }
}
