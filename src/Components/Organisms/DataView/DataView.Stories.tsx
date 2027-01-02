import { DataView } from './Index'
import { AGUMON_SPECIES } from '@/GameData/Digimon/Index'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/organisms/DataView',
  component: DataView,
  tags: ['autodocs']
} satisfies Meta<typeof DataView>

export default meta
type Story = StoryObj<typeof meta>

export const Table: Story = {
  args: {
    groups: [{ label: 'Rookie', items: [AGUMON_SPECIES] }],
    displayFormat: 'table',
    getPresentation: (item) => ({
      visual: String(item.id),
      title: String(item.id)
    }),
    onSelect: () => undefined
  },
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
  args: {
    groups: [{ label: 'Rookie', items: [AGUMON_SPECIES] }],
    displayFormat: 'table',
    getPresentation: (item) => ({
      visual: String(item.id),
      title: String(item.id)
    })
  },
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
  args: {
    groups: [{ label: 'Rookie', items: [AGUMON_SPECIES] }],
    displayFormat: 'list',
    getPresentation: (item) => ({
      visual: String(item.id),
      title: String(item.id)
    }),
    onSelect: () => undefined
  },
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
