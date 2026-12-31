import type { ComponentProps } from 'react'

import { AGUMON_SPECIES } from '@/GameData/Digimon'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { CaptureArena } from '@/Components/organisms/CaptureArena/CaptureArena.component'

const meta = {
  title: 'Components/organisms/CaptureArena',
  component: CaptureArena,
  tags: ['autodocs']
} satisfies Meta<typeof CaptureArena>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    arenaRef: { current: null },
    targetRef: { current: null },
    feedback: { id: 1, type: 'success' },
    species: AGUMON_SPECIES,
    onPointerDown: () => undefined
  } as unknown as ComponentProps<typeof CaptureArena>
}
