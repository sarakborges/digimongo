import type { ComponentProps } from 'react'

import { ResearchScreen } from './ResearchScreen.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/ResearchScreen/ResearchScreen',
  component: ResearchScreen,
  tags: ['autodocs']
} satisfies Meta<typeof ResearchScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    showIntroduction: true,
    onDismissIntroduction: () => undefined,
    onBack: () => undefined
  } as unknown as ComponentProps<typeof ResearchScreen>
}
