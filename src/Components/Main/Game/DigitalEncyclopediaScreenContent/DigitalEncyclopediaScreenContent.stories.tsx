import type { DigimonSpecies } from '../../../../Types'
import { DigitalEncyclopediaScreenContent } from './DigitalEncyclopediaScreenContent.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const species: DigimonSpecies = {
  id: 'agumon',
  name: 'Agumon',
  japaneseName: 'アグモン',
  stage: 'Rookie',
  attribute: 'Vaccine',
  fields: ["Dragon's Roar"],
  attackIds: ['charge'],
  baseStats: { attack: 10, defense: 8, stamina: 12 },
  codeFragmentDrop: { min: 1, max: 2 },
  patternDropChance: 0.1,
  description: 'A small reptilian Digimon with a brave personality.',
  referenceUrl:
    'https://digimon.net/reference/detail.php?directory_name=agumon',
  capture: {
    clicksRequired: 3,
    missEscapeChanceIncrease: 0.1,
    movementPattern: 'stationary',
    movementSpeed: 0,
    hitboxWidth: 80,
    hitboxHeight: 80
  }
}

const meta = {
  title: 'Components/Main/Game/DigitalEncyclopediaScreenContent',
  component: DigitalEncyclopediaScreenContent,
  tags: ['autodocs']
} satisfies Meta<typeof DigitalEncyclopediaScreenContent>

export default meta
type Story = StoryObj<typeof meta>

export const SpeciesList: Story = {
  args: {
    allSpeciesList: [species],
    speciesById: { agumon: species },
    speciesList: [species],
    searchTerm: '',
    viewFormat: 'table',
    onSearchChange: () => undefined,
    onSelectSpecies: () => undefined
  }
}
