import type { ComponentProps } from 'react'

import { MainMenuScreenOption } from './MainMenuScreenOption.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/MainMenuScreenOption/MainMenuScreenOption',
  component: MainMenuScreenOption,
  tags: ['autodocs']
} satisfies Meta<typeof MainMenuScreenOption>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: 'Sample title',
    description: 'A small reptilian Digimon with a brave personality.',
    icon: 'Sample content',
    onClick: () => undefined
  } as unknown as ComponentProps<typeof MainMenuScreenOption>
}
