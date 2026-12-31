import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigitalEncyclopediaReferenceAttacks } from '@/Components/organisms/DigitalEncyclopediaReferenceAttacks'

const meta = {
  title: 'Components/organisms/DigitalEncyclopediaReferenceAttacks',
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
