import type { Meta, StoryObj } from '@storybook/react-vite'

import { FirstVisitIntroductionModal } from '@/Components/organisms/FirstVisitIntroductionModal/Index'

const meta = {
  title: 'Components/organisms/FirstVisitIntroductionModal',
  component: FirstVisitIntroductionModal,
  tags: ['autodocs']
} satisfies Meta<typeof FirstVisitIntroductionModal>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: 'Sample title',
    description: 'A small reptilian Digimon with a brave personality.',
    onContinue: () => undefined
  }
}
