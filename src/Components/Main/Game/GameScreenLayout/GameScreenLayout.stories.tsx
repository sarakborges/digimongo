import { Button } from '@/DesignSystem/Button'

import { GameScreenLayout } from './GameScreenLayout.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GameScreenLayout',
  component: GameScreenLayout,
  tags: ['autodocs']
} satisfies Meta<typeof GameScreenLayout>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  render: () => (
    <div style={{ position: 'relative', height: '640px' }}>
      <GameScreenLayout data-layer="background" data-enter-animation="fade">
        <div style={{ padding: '24px' }}>
          <h1>Screen title</h1>
          <p>Primary screen content.</p>
        </div>
      </GameScreenLayout>
    </div>
  )
}

export const TabsAndOverlayControls: Story = {
  render: () => (
    <div style={{ position: 'relative', height: '640px' }}>
      <GameScreenLayout
        data-layer="foreground"
        data-touch-action="pan-y"
        tabs={<Button variant="tab">Overview</Button>}
        controls={<Button size="control">+</Button>}
        data-controls-placement="overlay"
        closeButton={<Button size="control">×</Button>}
      >
        <div style={{ padding: '24px' }}>
          <h1>Tabbed screen</h1>
          <p>Content with navigation, close and overlay controls.</p>
        </div>
      </GameScreenLayout>
    </div>
  )
}

export const Exiting: Story = {
  render: () => (
    <div style={{ position: 'relative', height: '640px' }}>
      <GameScreenLayout data-exit-animation="fade" data-exiting="true">
        <div style={{ padding: '24px' }}>
          <h1>Closing screen</h1>
          <p>This story demonstrates the exiting state.</p>
        </div>
      </GameScreenLayout>
    </div>
  )
}
