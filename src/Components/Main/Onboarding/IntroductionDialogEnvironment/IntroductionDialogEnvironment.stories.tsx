import { IntroductionDialogEnvironment } from './IntroductionDialogEnvironment.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Onboarding/IntroductionDialogEnvironment/IntroductionDialogEnvironment',
  component: IntroductionDialogEnvironment,
  tags: ['autodocs']
} satisfies Meta<typeof IntroductionDialogEnvironment>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
