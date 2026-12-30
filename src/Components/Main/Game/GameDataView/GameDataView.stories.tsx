import type { ComponentProps } from 'react'

import { AGUMON_SPECIES } from '@/GameData/Digimon'

import { GameDataView } from './GameDataView.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GameDataView/GameDataView',
  component: GameDataView,
  tags: ['autodocs']
} satisfies Meta<typeof GameDataView>

export default meta
type Story = StoryObj<typeof meta>

export const Table: Story = {
  args: {
    groups: [{ label: 'Rookie', items: [AGUMON_SPECIES] }],
    displayFormat: 'table',
    getPresentation: (species: (typeof AGUMON_SPECIES)) => ({
      visual: <span>{species.name}</span>,
      title: species.name,
      meta: species.stage,
      ariaLabel: species.name
    }),
    onSelect: () => undefined
  } as unknown as ComponentProps<typeof GameDataView>
}
