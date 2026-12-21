import type { ComponentProps } from 'react'

import { DigimonDetailsHero } from './DigimonDetailsHero.component'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/Main/Game/DigimonDetailsHero/DigimonDetailsHero',
  component: DigimonDetailsHero,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonDetailsHero>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    displayName: 'Sample value',
    cp: 125,
    levelProgress: 1,
    attribute: 'Vaccine',
    fields: ['Sample value']
  } as unknown as ComponentProps<typeof DigimonDetailsHero>
}
