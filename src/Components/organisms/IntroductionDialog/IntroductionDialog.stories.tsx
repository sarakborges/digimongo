import type { ComponentProps } from 'react'

import { IntroductionDialog } from './IntroductionDialog.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Onboarding/IntroductionDialog/IntroductionDialog',
  component: IntroductionDialog,
  tags: ['autodocs']
} satisfies Meta<typeof IntroductionDialog>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onContinue: () => undefined
  } as unknown as ComponentProps<typeof IntroductionDialog>
}
