import type { Meta, StoryObj } from '@storybook/react-vite'

import { GameMenuLayer } from './GameMenuLayer.component'

const species = {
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
  description: 'A small reptilian Digimon.',
  referenceUrl: 'https://digimon.net/reference/detail.php?directory_name=agumon',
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
  title: 'Components/Main/Game/GameMenuLayer',
  component: GameMenuLayer,
  tags: ['autodocs']
} satisfies Meta<typeof GameMenuLayer>

export default meta
type Story = StoryObj<typeof meta>

export const MainMenu: Story = {
  args: {
    screen: 'menu',
    speciesById: { agumon: species },
    playerName: 'Tamer',
    experience: 125,
    digitalEnergy: 100,
    codeFragments: 12,
    discoveredPatternsCount: 0,
    statistics: {
      totalDigimonsCaught: 1,
      speciesCaught: ['Agumon'],
      fieldsCaught: ["Dragon's Roar"],
      attributesCaught: ['Vaccine'],
      fieldCaptureCounts: { "Dragon's Roar": 1 },
      attributeCaptureCounts: { Vaccine: 1 },
      digitamasHatched: 0,
      digitamasFound: 0,
      digimonsComposed: 0
    },
    dailyStreaks: {
      captures: { lastDate: '2026-12-20', days: 2 },
      accessPoints: { lastDate: '2026-12-20', days: 3 }
    },
    showEncyclopediaIntroduction: false,
    showResearchIntroduction: false,
    showQuestsIntroduction: false,
    onCloseMenu: () => undefined,
    onLogout: () => undefined,
    onOpenDigimons: () => undefined,
    onOpenInventory: () => undefined,
    onOpenEncyclopedia: () => undefined,
    onOpenResearch: () => undefined,
    onDismissEncyclopediaIntroduction: () => undefined,
    onDismissResearchIntroduction: () => undefined,
    onDismissQuestsIntroduction: () => undefined,
    onRenamePlayerName: async () => true,
    notifyGameEvent: () => undefined,
    onCloseProfile: () => undefined,
    onBackToMenu: () => undefined
  }
}
