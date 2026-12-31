import type { ComponentProps } from 'react'

import { DigimonAttacksSection } from './DigimonAttacksSection.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/organisms/DigimonAttacksSection',
  component: DigimonAttacksSection,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonAttacksSection>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    attacks: [{ label: 'Sample label' }]
  } as unknown as ComponentProps<typeof DigimonAttacksSection>
}
