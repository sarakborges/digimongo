import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonArtwork } from '@/Components/atoms/DigimonArtwork/Index'

const meta = {
  title: 'Components/atoms/DigimonArtwork',
  component: DigimonArtwork,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonArtwork>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    alt: 'Digimon artwork'
  }
}
