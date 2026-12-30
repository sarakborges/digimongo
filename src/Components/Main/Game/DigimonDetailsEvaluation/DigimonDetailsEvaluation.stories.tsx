import { DigimonDetailsEvaluation } from './DigimonDetailsEvaluation.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/DigimonDetailsEvaluation/DigimonDetailsEvaluation',
  component: DigimonDetailsEvaluation,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonDetailsEvaluation>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    ivs: { attack: 12, defense: 8, stamina: 15 }
  }
}

export const NoAppraisal: Story = {
  args: {
    ivs: { attack: 2, defense: 3, stamina: 4 }
  }
}

export const MissingValues: Story = {
  args: {}
}
