import type { Meta, StoryObj } from '@storybook/react-vite'

import { IntroductionDialogSpeaker } from '@/Components/molecules/IntroductionDialogSpeaker/Index'

const meta = {
  title: 'Components/molecules/IntroductionDialogSpeaker',
  component: IntroductionDialogSpeaker,
  tags: ['autodocs']
} satisfies Meta<typeof IntroductionDialogSpeaker>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    name: 'Agumon'
  }
}
