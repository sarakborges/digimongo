import { DigimonArtwork } from './Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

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
