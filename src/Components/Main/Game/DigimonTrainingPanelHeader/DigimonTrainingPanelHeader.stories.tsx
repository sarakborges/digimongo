import type { ComponentProps } from 'react'

import { DigimonTrainingPanelHeader } from './DigimonTrainingPanelHeader.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title:
    'Components/Main/Game/DigimonTrainingPanelHeader/DigimonTrainingPanelHeader',
  component: DigimonTrainingPanelHeader,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonTrainingPanelHeader>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    currentCp: 1,
    nextCp: 1
  } as unknown as ComponentProps<typeof DigimonTrainingPanelHeader>
}
