import type { ComponentProps } from 'react'

import { WorldPointScreen } from './WorldPointScreen.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/WorldPointScreen/WorldPointScreen',
  component: WorldPointScreen,
  tags: ['autodocs']
} satisfies Meta<typeof WorldPointScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    variant: 'access-point',
    ariaLabel: 'Sample value',
    categoryLabel: 'Sample value',
    name: 'Agumon'
  } as unknown as ComponentProps<typeof WorldPointScreen>
}
