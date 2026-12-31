import type { Meta, StoryObj } from '@storybook/react-vite'

import { ResearchScreen } from '@/Components/pages/ResearchScreen/ResearchScreen.component'

const meta = {
  title: 'Components/pages/ResearchScreen',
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
  }
}
