import type { ComponentProps } from 'react'

import { DigimonDetailsAttacks } from './DigimonDetailsAttacks.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/DigimonDetailsAttacks/DigimonDetailsAttacks',
  component: DigimonDetailsAttacks,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonDetailsAttacks>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    attacks: [{ label: 'Sample label' }]
  } as unknown as ComponentProps<typeof DigimonDetailsAttacks>
}
