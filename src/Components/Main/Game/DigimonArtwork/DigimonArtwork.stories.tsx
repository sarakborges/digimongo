import type { ComponentProps } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonArtwork } from '@/Components/Main/Game/DigimonArtwork/DigimonArtwork.component'

const meta = {
  title: 'Components/Main/Game/DigimonArtwork/DigimonArtwork',
  component: DigimonArtwork,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonArtwork>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {} as unknown as ComponentProps<typeof DigimonArtwork>
}
