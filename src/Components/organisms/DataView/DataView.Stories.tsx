import { AGUMON_SPECIES } from '@/GameData/Digimon'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { DataView } from '@/Components/organisms/DataView/Index'

const meta = {
  title: 'Components/organisms/DataView',
  component: DataView,
  tags: ['autodocs']
} satisfies Meta<typeof DataView>

export default meta
type Story = StoryObj<typeof meta>

export const Table: Story = {
  render: () => (
    <DataView
      groups={[{ label: 'Rookie', items: [AGUMON_SPECIES] }]}
      displayFormat="table"
      getPresentation={(species) => ({
        visual: <span>{species.name}</span>,
        title: species.name,
        meta: species.stage
      })}
      onSelect={() => undefined}
    />
  )
}

export const ReadOnlyTable: Story = {
  render: () => (
    <DataView
      groups={[{ label: 'Rookie', items: [AGUMON_SPECIES] }]}
      displayFormat="table"
      getPresentation={(species) => ({
        visual: <span>{species.name}</span>,
        title: species.name,
        meta: species.stage
      })}
    />
  )
}

export const List: Story = {
  render: () => (
    <DataView
      groups={[{ label: 'Rookie', items: [AGUMON_SPECIES] }]}
      displayFormat="list"
      getPresentation={(species) => ({
        visual: <span>{species.name}</span>,
        title: species.name,
        description: species.stage
      })}
      onSelect={() => undefined}
    />
  )
}
