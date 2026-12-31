import { ScreenBackdrop } from './ScreenBackdrop.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/atoms/ScreenBackdrop',
  component: ScreenBackdrop,
  tags: ['autodocs']
} satisfies Meta<typeof ScreenBackdrop>

export default meta
type Story = StoryObj<typeof meta>

export const Grid: Story = {
  render: () => (
    <div
      style={{
        position: 'relative',
        isolation: 'isolate',
        minHeight: '320px'
      }}
    >
      <ScreenBackdrop pattern="grid" />
      <h2>Grid backdrop</h2>
    </div>
  )
}

export const Scanlines: Story = {
  render: () => (
    <div
      style={{
        position: 'relative',
        isolation: 'isolate',
        minHeight: '320px'
      }}
    >
      <ScreenBackdrop pattern="scanlines" />
      <h2>Scanline backdrop</h2>
    </div>
  )
}
