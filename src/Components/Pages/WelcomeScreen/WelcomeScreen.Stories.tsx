import { WelcomeScreen } from './WelcomeScreen.Component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/pages/WelcomeScreen',
  component: WelcomeScreen,
  tags: ['autodocs']
} satisfies Meta<typeof WelcomeScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onCreateAccount: () => undefined
  }
}
