import type { Meta, StoryObj } from '@storybook/react-vite'

import { IntroductionDialog } from '@/Components/organisms/IntroductionDialog/Index'

const meta = {
  title: 'Components/organisms/IntroductionDialog',
  component: IntroductionDialog,
  tags: ['autodocs']
} satisfies Meta<typeof IntroductionDialog>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onContinue: () => undefined
  }
}
