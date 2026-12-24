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
    titleId: 'digimon-evaluation-title',
    appraisalStars: 2,
    ivs: [
      { name: 'Attack', value: 12 },
      { name: 'Defense', value: 10 },
      { name: 'Stamina', value: 8 }
    ]
  }
}
