import type { ComponentProps } from 'react'

import { IntroductionDialogSpeaker } from './IntroductionDialogSpeaker.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Onboarding/IntroductionDialogSpeaker/IntroductionDialogSpeaker',
  component: IntroductionDialogSpeaker,
  tags: ['autodocs']
} satisfies Meta<typeof IntroductionDialogSpeaker>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    name: 'Agumon'
  } as unknown as ComponentProps<typeof IntroductionDialogSpeaker>
}
