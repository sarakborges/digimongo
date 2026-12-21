import type { ComponentProps } from 'react'

import { GameTabs } from './GameTabs.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/GameTabs/GameTabs',
  component: GameTabs,
  tags: ['autodocs']
} satisfies Meta<typeof GameTabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    activeTab: {},
    tabs: [{ value: 'Sample value', label: 'Sample label' }],
    ariaLabel: 'Sample value',
    onChange: () => undefined
  } as unknown as ComponentProps<typeof GameTabs>
}
