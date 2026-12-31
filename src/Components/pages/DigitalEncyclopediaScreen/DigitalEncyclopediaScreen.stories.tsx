import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigitalEncyclopediaScreen } from '@/Components/pages/DigitalEncyclopediaScreen/DigitalEncyclopediaScreen.component'

const meta = {
  title: 'Components/pages/DigitalEncyclopediaScreen',
  component: DigitalEncyclopediaScreen,
  tags: ['autodocs']
} satisfies Meta<typeof DigitalEncyclopediaScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    showIntroduction: true,
    onDismissIntroduction: () => undefined,
    onBack: () => undefined
  }
}
