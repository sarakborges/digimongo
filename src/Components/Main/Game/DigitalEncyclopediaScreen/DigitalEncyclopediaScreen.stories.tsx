import type { ComponentProps } from 'react'

import { DigitalEncyclopediaScreen } from './DigitalEncyclopediaScreen.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/DigitalEncyclopediaScreen/DigitalEncyclopediaScreen',
  component: DigitalEncyclopediaScreen,
  tags: ['autodocs']
} satisfies Meta<typeof DigitalEncyclopediaScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    speciesById: {},
    showIntroduction: true,
    onDismissIntroduction: () => undefined,
    onBack: () => undefined
  } as unknown as ComponentProps<typeof DigitalEncyclopediaScreen>
}
