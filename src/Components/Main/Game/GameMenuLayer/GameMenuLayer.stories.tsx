import type { Meta, StoryObj } from '@storybook/react-vite'

import { DIGIMON_SPECIES } from '../../../../Constants/Digimon.constants'
import { GameMenuLayer } from './GameMenuLayer.component'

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
    speciesById: DIGIMON_SPECIES,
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
