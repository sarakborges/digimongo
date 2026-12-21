import type { ComponentProps } from 'react'

import { DigitalEncyclopediaGrid } from './DigitalEncyclopediaGrid.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/DigitalEncyclopediaGrid/DigitalEncyclopediaGrid',
  component: DigitalEncyclopediaGrid,
  tags: ['autodocs']
} satisfies Meta<typeof DigitalEncyclopediaGrid>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    speciesList: [
      {
        id: 'sample-id',
        name: 'Agumon',
        japaneseName: 'アグモン',
        stage: 'Rookie',
        attribute: 'Vaccine',
        fields: ['Sample value'],
        attackIds: ['charge'],
        baseStats: { attack: 1, defense: 1, stamina: 1 },
        codeFragmentDrop: { min: 1, max: 1 },
        patternDropChance: 1,
        description: 'A small reptilian Digimon with a brave personality.',
        referenceUrl:
          'https://digimon.net/reference/detail.php?directory_name=agumon',
        capture: {
          clicksRequired: 1,
          missEscapeChanceIncrease: 1,
          movementPattern: 'stationary',
          movementSpeed: 1,
          hitboxWidth: 1,
          hitboxHeight: 1
        }
      }
    ],
    onSelectSpecies: () => undefined
  } as unknown as ComponentProps<typeof DigitalEncyclopediaGrid>
}
