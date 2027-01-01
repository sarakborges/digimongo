import type { Meta, StoryObj } from '@storybook/react-vite'

import { DigimonClassification } from '@/Components/molecules/DigimonClassification/Index'

const meta = {
  title: 'Components/molecules/DigimonClassification',
  component: DigimonClassification,
  tags: ['autodocs']
} satisfies Meta<typeof DigimonClassification>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    attribute: 'Vaccine',
    fields: ['Nature Spirits']
  }
}
