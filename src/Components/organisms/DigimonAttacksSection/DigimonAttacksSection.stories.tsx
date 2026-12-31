import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonAttacksSection } from '@/Components/organisms/DigimonAttacksSection'

const meta = {
  title: 'Components/organisms/DigimonAttacksSection',
  component: DigimonAttacksSection,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonAttacksSection>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    attacks: [{ label: 'Fast attack' }]
  }
}
