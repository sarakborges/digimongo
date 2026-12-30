import { createRef } from 'react'

import { AGUMON_SPECIES } from '@/GameData/Digimon'

import { CaptureScreenTarget } from './CaptureScreenTarget.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/CaptureScreenTarget',
  component: CaptureScreenTarget,
  tags: ['autodocs']
} satisfies Meta<typeof CaptureScreenTarget>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        minHeight: '240px',
        placeItems: 'center',
        background: 'var(--palette-navy)'
      }}
    >
      <CaptureScreenTarget
        targetRef={createRef<HTMLDivElement>()}
        width={164}
        height={164}
        movementPatterns={[]}
        image={AGUMON_SPECIES.image}
      />
    </div>
  )
}

export const Echoing: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        minHeight: '240px',
        placeItems: 'center',
        background: 'var(--palette-navy)'
      }}
    >
      <CaptureScreenTarget
        targetRef={createRef<HTMLDivElement>()}
        width={164}
        height={164}
        movementPatterns={['echoing']}
        image={AGUMON_SPECIES.image}
      />
    </div>
  )
}
