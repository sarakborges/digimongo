import { MainScreenBackdrop } from './MainScreenBackdrop.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/MainScreenBackdrop',
  component: MainScreenBackdrop,
  tags: ['autodocs']
} satisfies Meta<typeof MainScreenBackdrop>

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
      <MainScreenBackdrop pattern="grid" />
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
      <MainScreenBackdrop pattern="scanlines" />
      <h2>Scanline backdrop</h2>
    </div>
  )
}
