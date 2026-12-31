import type { Meta, StoryObj } from '@storybook/react-vite'

import { MainMenuScreen } from '@/Components/pages/MainMenuScreen/MainMenuScreen.component'

const meta = {
  title: 'Components/pages/MainMenuScreen',
  component: MainMenuScreen,
  tags: ['autodocs']
} satisfies Meta<typeof MainMenuScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onNavigate: () => undefined,
    onLogout: () => undefined
  }
}
