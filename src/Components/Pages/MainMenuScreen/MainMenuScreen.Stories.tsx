import { MainMenuScreen } from './MainMenuScreen.Component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/pages/MainMenuScreen',
  component: MainMenuScreen,
  tags: ['autodocs']
} satisfies Meta<typeof MainMenuScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
