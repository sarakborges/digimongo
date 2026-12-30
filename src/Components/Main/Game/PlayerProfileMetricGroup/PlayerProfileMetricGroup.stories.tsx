import { PlayerProfileMetricGroup } from './PlayerProfileMetricGroup.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/PlayerProfileMetricGroup',
  component: PlayerProfileMetricGroup,
  tags: ['autodocs']
} satisfies Meta<typeof PlayerProfileMetricGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: 'Collection',
    children: (
      <dl>
        <div>
          <dt>Captured</dt>
          <dd>24</dd>
        </div>
        <div>
          <dt>Digitamas hatched</dt>
          <dd>8</dd>
        </div>
      </dl>
    )
  }
}

export const CategoryGroup: Story = {
  args: {
    title: 'Attributes',
    children: (
      <dl>
        <div>
          <dt>Data</dt>
          <dd>12</dd>
        </div>
        <div>
          <dt>Vaccine</dt>
          <dd>7</dd>
        </div>
      </dl>
    )
  }
}
