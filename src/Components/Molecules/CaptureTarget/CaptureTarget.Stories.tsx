import { createRef } from 'react'

import { CaptureTarget } from './Index'
import { AGUMON_SPECIES } from '@/GameData/Digimon/Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/molecules/CaptureTarget',
  component: CaptureTarget,
  tags: ['autodocs']
} satisfies Meta<typeof CaptureTarget>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    targetRef: createRef<HTMLDivElement>(),
    width: 164,
    height: 164,
    movementPatterns: [],
    image: AGUMON_SPECIES.image
  },
  render: () => (
    <div
      style={{
        display: 'grid',
        minHeight: '240px',
        placeItems: 'center',
        background: 'var(--palette-navy)'
      }}
    >
      <CaptureTarget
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
  args: {
    targetRef: createRef<HTMLDivElement>(),
    width: 164,
    height: 164,
    movementPatterns: ['echoing'],
    image: AGUMON_SPECIES.image
  },
  render: () => (
    <div
      style={{
        display: 'grid',
        minHeight: '240px',
        placeItems: 'center',
        background: 'var(--palette-navy)'
      }}
    >
      <CaptureTarget
        targetRef={createRef<HTMLDivElement>()}
        width={164}
        height={164}
        movementPatterns={['echoing']}
        image={AGUMON_SPECIES.image}
      />
    </div>
  )
}
