import { DigitalEncyclopediaReferenceAttacks } from './DigitalEncyclopediaReferenceAttacks.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/DigitalEncyclopediaReferenceAttacks',
  component: DigitalEncyclopediaReferenceAttacks,
  tags: ['autodocs']
} satisfies Meta<typeof DigitalEncyclopediaReferenceAttacks>

export default meta
type Story = StoryObj<typeof meta>

export const AgumonReferenceAttacks: Story = {
  args: {
    attacks: ['Spitfire', 'Cross Fight', 'Sharp Nail']
  }
}
