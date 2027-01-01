import { ScreenLayout } from './ScreenLayout.Component'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from '@/DesignSystem/Button/Index'

const meta = {
  title: 'Components/templates/ScreenLayout',
  component: ScreenLayout,
  tags: ['autodocs']
} satisfies Meta<typeof ScreenLayout>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = {
  args: { children: null },
  render: () => (
    <div style={{ position: 'relative', height: '640px' }}>
      <ScreenLayout data-layer="background" data-enter-animation="fade">
        <div style={{ padding: '24px' }}>
          <h1>Screen title</h1>
          <p>Primary screen content.</p>
        </div>
      </ScreenLayout>
    </div>
  )
}

export const TabsAndOverlayControls: Story = {
  args: { children: null },
  render: () => (
    <div style={{ position: 'relative', height: '640px' }}>
      <ScreenLayout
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
      </ScreenLayout>
    </div>
  )
}

export const Exiting: Story = {
  args: { children: null },
  render: () => (
    <div style={{ position: 'relative', height: '640px' }}>
      <ScreenLayout data-exit-animation="fade" data-exiting="true">
        <div style={{ padding: '24px' }}>
          <h1>Closing screen</h1>
          <p>This story demonstrates the exiting state.</p>
        </div>
      </ScreenLayout>
    </div>
  )
}
