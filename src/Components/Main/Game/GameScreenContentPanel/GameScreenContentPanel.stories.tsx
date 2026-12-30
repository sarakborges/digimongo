import { Button } from '@/DesignSystem/Button'

import { GameScreenContentPanel } from './GameScreenContentPanel.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GameScreenContentPanel',
  component: GameScreenContentPanel,
  tags: ['autodocs']
} satisfies Meta<typeof GameScreenContentPanel>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: (
      <>
        <h2>Screen content</h2>
        <p>Content stays inside the available screen area.</p>
      </>
    )
  }
}

export const Subtabs: Story = {
  args: {
    variant: 'subtabs',
    touchAction: 'pan-y',
    children: (
      <>
        <h2>Subtab content</h2>
        <p>Horizontal navigation is handled by the parent tab panel.</p>
      </>
    )
  }
}

export const OverlayControls: Story = {
  args: {
    controlsPlacement: 'overlay',
    touchAction: 'pan-y',
    controls: <Button size="control">+</Button>,
    children: (
      <>
        <h2>Content with overlay controls</h2>
        <p>Controls remain positioned over the content panel.</p>
      </>
    )
  }
}
