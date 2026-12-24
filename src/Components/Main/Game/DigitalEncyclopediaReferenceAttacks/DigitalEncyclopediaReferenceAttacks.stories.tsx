import { AGUMON_SPECIES } from '../../../../GameData/Digimon/Agumon.digimon'
import { DigitalEncyclopediaReferenceAttacks } from './DigitalEncyclopediaReferenceAttacks.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/DigitalEncyclopediaReferenceAttacks/DigitalEncyclopediaReferenceAttacks',
  component: DigitalEncyclopediaReferenceAttacks,
  tags: ['autodocs']
} satisfies Meta<typeof DigitalEncyclopediaReferenceAttacks>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    attacks: AGUMON_SPECIES.referenceAttacks ?? []
  }
}
