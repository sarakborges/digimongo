import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonAttacksSection } from '@/Components/organisms/DigimonAttacksSection/Index'

const meta = {
  title: 'Components/organisms/DigimonAttacksSection',
  component: DigimonAttacksSection,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonAttacksSection>

export default meta
type Story = StoryObj<typeof meta>

export const EquippedAttacks: Story = {
  args: {
    variant: 'equipped',
    attacks: [{ label: 'Fast attack' }]
  }
}

export const ReferenceAttacks: Story = {
  args: {
    variant: 'reference',
    attacks: ['Spitfire', 'Cross Fight', 'Sharp Nail']
  }
}
