import type { ComponentProps } from 'react'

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
    titleId: 'Sample value',
    appraisalStars: 1,
    ivs: [{ name: 'Agumon', value: 'Sample value' }]
  } as unknown as ComponentProps<typeof DigimonDetailsEvaluation>
}
