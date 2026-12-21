import type { ComponentProps } from 'react'

import { FirstVisitIntroductionModal } from './FirstVisitIntroductionModal.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/FirstVisitIntroductionModal/FirstVisitIntroductionModal',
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
  } as unknown as ComponentProps<typeof FirstVisitIntroductionModal>
}
