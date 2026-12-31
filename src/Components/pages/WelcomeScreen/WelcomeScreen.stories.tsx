import type { ComponentProps } from 'react'

import { WelcomeScreen } from './WelcomeScreen.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Onboarding/WelcomeScreen/WelcomeScreen',
  component: WelcomeScreen,
  tags: ['autodocs']
} satisfies Meta<typeof WelcomeScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onCreateAccount: () => undefined
  } as unknown as ComponentProps<typeof WelcomeScreen>
}
